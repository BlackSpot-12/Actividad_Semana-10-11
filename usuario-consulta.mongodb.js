db.createUser({
  user: "consulta",
  pwd: "Consulta123*",
  roles: [ { role: "read", db: "gestion_academica" } ]
})
