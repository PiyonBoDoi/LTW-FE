import React from "react";

export default function Home({ user }) {
  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: 20,
        backgroundColor: "#f5f5f5",
      }}
    >
      {user ? (
        <>
          <h1 style={{ marginBottom: 20 }}>Hello, {user.first_name}!</h1>
          <p style={{ fontSize: 18, color: "#333" }}>
            This is Viet's blog - AT314
          </p>
        </>
      ) : (
        <>
          <h1 style={{ marginBottom: 20 }}>Hello!</h1>
          <p style={{ fontSize: 18, color: "#333", lineHeight: 1.6 }}>
            This is Viet's blog - AT314
            <br />
            You are not logged in yet, please log in or register an account.
          </p>
        </>
      )}
    </div>
  );
}