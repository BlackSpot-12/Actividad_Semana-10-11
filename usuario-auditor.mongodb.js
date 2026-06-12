db.createUser({
  user: "auditor",
  pwd: "Auditor123*",
  roles: [ { role: "read", db: "gestion_academica" } ]
})