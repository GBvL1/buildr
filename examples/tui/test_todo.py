import todo
todo.tasks[:]=[("a",False)]
for bad in ("d","d x","d -1","d 1","d ²"): assert todo.run(bad).startswith("No such"),bad
assert todo.run("a  ").startswith("Nothing")
assert todo.run("d 0")=="Marked task 0 done." and todo.tasks==[("a",True)]
print("OK")
