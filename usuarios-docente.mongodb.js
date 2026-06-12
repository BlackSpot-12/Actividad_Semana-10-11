use("gestion_academica")

db.createUser({
  user: "docente",
  pwd: "Docente123*",
  roles: [ { role: "readWrite", db: "gestion_academica" } ]
})
