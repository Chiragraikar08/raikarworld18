require('dotenv').config()
const express = require('express');
const app = express()
const port = 3001
const githubData = {
    "login": "chirag99999",
    "id": 162723002,
    "node_id": "U_kwDOB-R43Q",
    "avatar_url": "https://avatars.githubusercontent.com/u/162723002?v=4",
    "gravatar_id": "",
    "url": "https://api.github.com/users/chirag99999",
    "html_url": "https://github.com/chirag99999",
    "followers_url": "https://api.github.com/users/chirag99999/followers",
    "following_url": "https://api.github.com/users/chirag99999/following{/other_user}",
    "gists_url": "https://api.github.com/users/chirag99999/gists{/gist_id}",
    "starred_url": "https://api.github.com/users/chirag99999/starred{/owner}{/repo}",
    "subscriptions_url": "https://api.github.com/users/chirag99999/subscriptions",
    "organizations_url": "https://api.github.com/users/chirag99999/orgs",
    "repos_url": "https://api.github.com/users/chirag99999/repos",
    "events_url": "https://api.github.com/users/chirag99999/events{/privacy}",
    "received_events_url": "https://api.github.com/users/chirag99999/received_events",
    "type": "User",
    "site_admin": false,
    "name": "Chirag",
    "company": null,
    "blog": "",
    "location": null,
    "email": null,
    "hireable": null,
    "bio": "I am a Developer",
    "twitter_username": "raikar_world",
    "public_repos": 21,
    "public_gists": 0,
    "followers": 0,
    "following": 1,
    "created_at": "2024-02-12T05:18:10Z",
    "updated_at": "2024-08-02T05:40:15Z"
  }


app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/twitter',(req,res) => {
    res.send('hiteshdotcom')
})
app.get('/login',(req,res)=>{
    res.send("<h1>please login at raikar world</ h1>")
})
app.get('/youtube',(req,res)=>{
    res.send("<h2>RAIKAR WORLD</h2>")
})
app.get('/github',(req,res)=>{
    
    res.json(githubData)
})
const PORT = process.env.PORT || port;

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`)
})