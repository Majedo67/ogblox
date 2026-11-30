const API = "https://ogblox.hmwhaalhrbyy.workers.dev";
const statusLine = document.querySelector("#status");
async function checkApi(){try{const response=await fetch(API+"/");const data=await response.json();statusLine.textContent=data.status==="online"?"OGBLOX servers are online.":"Server response received.";}catch{statusLine.textContent="Could not reach the server. You can still explore the welcome screen.";}}
document.querySelector("#guest").addEventListener("click",()=>{sessionStorage.setItem("ogblox_guest","true");statusLine.textContent="Guest mode selected. The playable game client is still being built.";});
document.querySelector("#create").addEventListener("click",()=>{statusLine.textContent="Account creation is coming next. Do not enter a password on this preview.";});
document.querySelector("#signin").addEventListener("click",()=>{statusLine.textContent="Sign-in is not enabled yet.";});
checkApi();