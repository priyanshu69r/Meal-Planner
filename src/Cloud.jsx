import React, { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { plan } from "./planner.mjs";

const url = import.meta.env.VITE_SUPABASE_URL;
const publicKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const client = url && publicKey ? createClient(url, publicKey) : null;

function validate(data) {
  if (
    !data ||
    !Number.isInteger(data.offset) ||
    data.offset < 0 ||
    data.offset >= 14 ||
    !Array.isArray(data.week) ||
    data.week.length !== 7 ||
    !data.week.every(
      (row) =>
        Array.isArray(row) && row.length === 4 && row.every(Number.isInteger),
    )
  ) {
    throw Error(
      "This snapshot is incompatible with this version of the planner.",
    );
  }
  plan(data.profile, data.week);
  return data;
}

export default function Cloud({ state, restore }) {
  const [user, setUser] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!client) return;
    const { data } = client.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (event === "SIGNED_OUT")
        setMessage("Signed out. Reset this browser to clear local details.");
    });
    return () => data.subscription.unsubscribe();
  }, []);
  if (!client) return null;

  async function run(action) {
    setBusy(true);
    setMessage("");
    try {
      setMessage(await action());
    } catch (error) {
      setMessage(error.message || "Connection failed. Try again.");
    } finally {
      setBusy(false);
    }
  }
  function authenticate(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const create = event.nativeEvent.submitter.value === "create";
    const values = new FormData(form);
    const credentials = {
      email: values.get("email").trim(),
      password: values.get("password"),
    };
    run(async () => {
      const { data, error } = create
        ? await client.auth.signUp({
            ...credentials,
            options: { emailRedirectTo: window.location.origin },
          })
        : await client.auth.signInWithPassword(credentials);
      if (error) throw error;
      if (!data.session)
        return "Check your email to confirm, then return here and sign in.";
      return "Signed in. Choose Save or Load below.";
    });
  }
  async function save() {
    const { error } = await client
      .from("meal_plans")
      .upsert({ user_id: user.id, snapshot: validate(state) });
    if (error) throw error;
    return "Week saved to your account.";
  }
  async function load() {
    const { data, error } = await client
      .from("meal_plans")
      .select("snapshot")
      .eq("user_id", user.id)
      .maybeSingle();
    if (error) throw error;
    if (!data) return "No saved week yet.";
    restore(validate(data.snapshot));
    return "Saved week loaded on this device.";
  }
  async function remove() {
    const { error } = await client
      .from("meal_plans")
      .delete()
      .eq("user_id", user.id);
    if (error) throw error;
    return "Cloud copy deleted. The local plan is unchanged.";
  }
  async function logout() {
    const { error } = await client.auth.signOut({ scope: "local" });
    if (error) throw error;
    return "Signed out. Reset this browser to clear local details.";
  }
  return (
    <details className="cloud">
      <summary>{user ? "Manage cloud plan" : "Save across devices"}</summary>
      {user ? (
        <>
          <small>{user.email}</small>
          <p>
            Save replaces your cloud copy with this profile and week. Load
            replaces this device’s plan.
          </p>
          <div className="pair">
            <button disabled={busy} onClick={() => run(save)}>
              Save week
            </button>
            <button disabled={busy} onClick={() => run(load)}>
              Load week
            </button>
          </div>
          <button
            disabled={busy}
            className="reset"
            onClick={() => {
              if (window.confirm("Delete your saved week from Supabase?"))
                run(remove);
            }}
          >
            Delete cloud copy
          </button>
          <button className="reset" disabled={busy} onClick={() => run(logout)}>
            Sign out
          </button>
        </>
      ) : (
        <form onSubmit={authenticate}>
          <p>
            Sign in to save your profile and week privately in Supabase. Guest
            plans stay on this device.
          </p>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              minLength="8"
              autoComplete="current-password"
              required
            />
          </label>
          <button className="primary" disabled={busy} value="login">
            Sign in
          </button>
          <button disabled={busy} value="create">
            Create account
          </button>
        </form>
      )}
      <small role="status">{busy ? "Connecting…" : message}</small>
    </details>
  );
}
