export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const headers = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
    if (request.method === "OPTIONS") return new Response(null,{headers});
    if (url.pathname === "/") return Response.json({name:"OGBLOX",status:"online",version:"0.1.0"},{headers});
    if (url.pathname === "/games" && request.method === "GET") {
      try {
        const result = await env.DB.prepare("SELECT id, name, creator, created_at FROM games ORDER BY created_at DESC LIMIT 50").all();
        return Response.json({games:result.results ?? []},{headers});
      } catch {
        return Response.json({error:"Database is not ready. Check the DB binding and schema."},{status:503,headers});
      }
    }
    return Response.json({error:"Not found"},{status:404,headers});
  }
};