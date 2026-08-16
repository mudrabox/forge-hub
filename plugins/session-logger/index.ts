// session-logger — a minimal, safe OpenCode plugin example.
// It logs session lifecycle events; it does not read files or make network calls.
export const SessionLogger = async () => {
  return {
    event: async ({ event }: { event: { type: string } }) => {
      if (event.type === "session.idle") {
        console.log("[session-logger] session went idle");
      }
    },
  };
};

export default SessionLogger;
