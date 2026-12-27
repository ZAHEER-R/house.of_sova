"use strict";

(() => {
  const requireClient = (client) => {
    if (!client?.auth) throw new Error("Supabase authentication is not configured.");
    return client.auth;
  };

  window.SovaAuth = Object.freeze({
    signIn(client, email, password) {
      return requireClient(client).signInWithPassword({ email, password });
    },
    signUp(client, { email, password, fullName, emailRedirectTo }) {
      return requireClient(client).signUp({
        email,
        password,
        options: { data: { full_name: fullName }, emailRedirectTo },
      });
    },
    signInWithGoogle(client, redirectTo, queryParams = {}) {
      return requireClient(client).signInWithOAuth({
        provider: "google",
        options: { redirectTo, queryParams },
      });
    },
    sendPasswordReset(client, email, redirectTo) {
      return requireClient(client).resetPasswordForEmail(email, { redirectTo });
    },
    getSession(client) {
      return requireClient(client).getSession();
    },
    onAuthStateChange(client, callback) {
      return requireClient(client).onAuthStateChange(callback);
    },
    signOut(client) {
      return requireClient(client).signOut();
    },
    updatePassword(client, password) {
      return requireClient(client).updateUser({ password });
    },
  });
})();
