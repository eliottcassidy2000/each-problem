import re,json,subprocess,sys,hashlib,datetime,secrets
from collections import defaultdict
SOURCE="7aa86d85a019c1b5744e217af7c38e608234b470"
repo=sys.argv[1] if len(sys.argv)>1 else "/tmp/weil-math-commits"
raw=subprocess.check_output(["git","-C",repo,"log","--no-merges","--format=%H%x09%at%x09%an%x09%s",SOURCE],text=True)
groups=defaultdict(list)
for line in raw.splitlines():
 sha,t,author,subject=line.split("\t",3)
 # Explicit calendar-labelled sessions are disambiguated by agent and declared date.
 m=re.match(r"\[?([\w-]+)-(20\d\d-\d\d-\d\d)-S(\d+[a-z]*)(?:[/ :\]\-]|$)",subject,re.I)
 if m:
  key="named:"+":".join(m.groups()).lower()
 elif (m:=re.match(r"(?i)^session\s*(\d+)(?:\b|:)",subject)):
  key="numbered:"+m[1]
 # Unlabelled sessions and custodial commits retain individual commit provenance,
 # since assuming adjacent commits are one session is not justified.
 else:
  key="commit:"+sha
 groups[key].append((int(t),sha,subject))
rows=[]
for k,v in groups.items():
 v.sort()
 rows.append({"key":k,"timestamp":v[0][0],"commits":[x[1] for x in v],"first":v[0][2],"last":v[-1][2]})
rows.sort(key=lambda x:(x["timestamp"],x["key"]))
encoded="\n".join(json.dumps(x,separators=(",",":"),ensure_ascii=False) for x in rows)+"\n"
open("weil-math-session-manifest.jsonl","w").write(encoded)
print("count",len(rows),"named",sum(x["key"].startswith("named:") for x in rows),"numbered",sum(x["key"].startswith("numbered:") for x in rows),"commit",sum(x["key"].startswith("commit:") for x in rows),"sha256",hashlib.sha256(encoded.encode()).hexdigest())
