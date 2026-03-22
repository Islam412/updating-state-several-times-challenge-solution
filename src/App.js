// The Task
// Challenge 1 of 2:
// Fix a request counter

// You’re working on an art marketplace app that lets the user submit multiple orders for an art item at the same time. Each time the user presses the “Buy” button, the “Pending” counter should increase by one. After three seconds, the “Pending” counter should decrease, and the “Completed” counter should increase.

// However, the “Pending” counter does not behave as intended. When you press “Buy”, it decreases to -1 (which should not be possible!). And if you click fast twice, both counters seem to behave unpredictably.

// Why does this happen? Fix both counters.


// import { useState } from 'react';

// export default function RequestTracker() {
//   const [pending, setPending] = useState(0);
//   const [completed, setCompleted] = useState(0);

//   // The fix erorr
//   // async function handleClick() {
//   //   setPending(pending + 1);
//   //   await delay(3000);
//   //   setPending(pending - 1);
//   //   setCompleted(completed + 1);
//   // }

//   async function handleClick() {
//     setPending((p) => {
//       return p + 1
//     });
//     await delay(3000);
//     setPending((p) => {
//       return p - 1
//     });
//     setCompleted((c) => {
//       return c + 1
//     });
//   }

//   return (
//     <>
//       <h3>
//         Pending: {pending}
//       </h3>
//       <h3>
//         Completed: {completed}
//       </h3>
//       <button onClick={handleClick}>
//         Buy     
//       </button>
//     </>
//   );
// }

// function delay(ms) {
//   return new Promise(resolve => {
//     setTimeout(resolve, ms);
//   });
// }




import { useState } from 'react';

export default function RequestTracker() {
  const [pending, setPending] = useState(0);
  const [completed, setCompleted] = useState(0);

  // The fix erorr
  // async function handleClick() {
  //   setPending(pending + 1);
  //   await delay(3000);
  //   setPending(pending - 1);
  //   setCompleted(completed + 1);
  // }

  async function handleClick() {
    setPending((p) => {
      return p + 1
    });
    await delay(3000);
    setPending((p) => {
      return p - 1
    });
    setCompleted((c) => {
      return c + 1
    });
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>🎨 Art Marketplace</h2>

        <div style={styles.counters}>
          <div style={{...styles.card, ...styles.glowPending}}>
            <h3>Pending</h3>
            <h1 style={styles.pending}>{pending}</h1>
            {pending > 0 && <span style={styles.badge}>Processing...</span>}
          </div>

          <div style={{...styles.card, ...styles.glowCompleted}}>
            <h3>Completed</h3>
            <h1 style={styles.completed}>{completed}</h1>
          </div>
        </div>

        <button 
          style={{
            ...styles.button,
            ...(pending > 5 ? styles.disabled : {})
          }} 
          onClick={handleClick}
          disabled={pending > 5}
        >
          {pending > 5 ? "Too many requests..." : "Buy 🎨"}
        </button>
      </div>
    </div>
  );
}

function delay(ms) {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}

// 🔥 Styles
const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)"
  },

  container: {
    textAlign: "center",
    padding: "40px",
    borderRadius: "20px",
    background: "#fff",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    minWidth: "320px"
  },

  title: {
    marginBottom: "30px",
    fontSize: "26px",
    fontWeight: "bold"
  },

  counters: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginBottom: "30px"
  },

  card: {
    padding: "25px",
    borderRadius: "15px",
    minWidth: "130px",
    transition: "0.3s",
    position: "relative"
  },

  glowPending: {
    background: "#fff7ed",
    boxShadow: "0 0 20px rgba(255,165,0,0.3)"
  },

  glowCompleted: {
    background: "#ecfdf5",
    boxShadow: "0 0 20px rgba(0,200,0,0.3)"
  },

  pending: {
    color: "#f97316",
    fontSize: "36px",
    margin: "10px 0",
    transition: "0.3s"
  },

  completed: {
    color: "#22c55e",
    fontSize: "36px",
    margin: "10px 0",
    transition: "0.3s"
  },

  badge: {
    fontSize: "12px",
    background: "#f97316",
    color: "#fff",
    padding: "4px 8px",
    borderRadius: "8px",
    position: "absolute",
    top: "-10px",
    right: "-10px"
  },

  button: {
    padding: "12px 30px",
    fontSize: "16px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #3b82f6, #6366f1)",
    color: "#fff",
    cursor: "pointer",
    transition: "0.3s",
    fontWeight: "bold"
  },

  disabled: {
    background: "#999",
    cursor: "not-allowed"
  }
};