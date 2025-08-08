



// $w.onReady(() => {
//   console.log("window type:", typeof window);
//   if (typeof window === "undefined") {
//     console.warn("⚠️ Still in SSR.");
//     return;
//   }

//   console.log("✅ Browser environment confirmed. Setting up message listener...");

//   window.addEventListener("message", (event) => {
//     console.log("📨 Message received from iframe:", event.data);

//     if (event.data.status === "loaded") {
//       console.log("✅ Iframe says it's ready. Sending init data...");

//       event.source.postMessage({
//         user: { name: "Dev Test", threadId: "thread_95yUXGjce7FO7D2QnJrEMKEZ" },
//         question: { questionId: "1", moduleId: "1" }
//       }, "*");
//     }
//   });
// });


// $w.onReady(() => {
//   // Prevent SSR errors
//   // if (typeof window === "undefined") {
//   //   console.warn("⚠️ SSR environment. Skipping window event listener.");
//   //   return;
//   // }

//   console.log("✅ Browser environment confirmed. Setting up message listener...");

//   window.addEventListener("message", (event) => {
//     console.log("📨 Message received from iframe:", event.data);

//     // Always respond with init data
//           console.log("sending post to", event.source);

//       event.source?.postMessage({
//       user: { name: "Dev Test", threadId: "thread_95yUXGjce7FO7D2QnJrEMKEZ" },
//       question: { questionId: "1", moduleId: "1" }
//     }, "*");
//   });
// });



// $w.onReady(() => {
//   const interval = setInterval(() => {
//           console.log("set interval start");

//     if (typeof window === "undefined") {
//       console.log("⚠️ Still in SSR, retrying...");
//       console.warn("⚠️ Still in SSR, retrying...");
//       return;
//     }
//           console.log("⚠️ past warn");


//     console.log("✅ Browser confirmed, setting up postMessage listener");

//     window.addEventListener("message", (event) => {
//       console.log("📨 Message from iframe:", event.data);

//       if (event.data.status === "loaded") {
//         console.log("✅ Iframe ready. Sending init payload...");
//         event.source?.postMessage({
//           user: { name: "Dev Test", threadId: "thread_95yUXGjce7FO7D2QnJrEMKEZ" },
//           question: { questionId: "1", moduleId: "1" }
//         }, "*");
//       }
//     });

//     clearInterval(interval); // ✅ Only run once once window is ready
//   }, 200); // Try every 200ms
// });
