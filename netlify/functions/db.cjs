exports.handler = async function (event) {
if (event.httpMethod === 'OPTIONS') {
return {
statusCode: 204,
headers: {
'Access-Control-Allow-Origin': '',
'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
'Access-Control-Allow-Headers': '',
},
}
}

const subPath = event.path.replace(/^/.netlify/functions/db/, '')
const query = event.rawQuery ? ?${event.rawQuery} : ''
const targetUrl = https://supabase.co${subPath}${query}

const headers = { ...event.headers }
delete headers.host

const res = await fetch(targetUrl, {
method: event.httpMethod,
headers,
body: event.body && event.httpMethod !== 'GET' && event.httpMethod !== 'HEAD' ? event.body : undefined,
})

const text = await res.text()
return {
statusCode: res.status,
headers: {
'Content-Type': res.headers.get('content-type') || 'application/json',
'Access-Control-Allow-Origin': '*',
},
body: text,
}
}
