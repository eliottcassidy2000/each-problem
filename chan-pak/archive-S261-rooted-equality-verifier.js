// Exact JS (Node 18+), no dependencies. Verifies fixed-triangle/spine zero language.
const bad=[[0,2],[0,4],[0,5],[0,6],[0,7],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[2,1],[2,2],[2,3],[2,4],[2,5],[2,6],[3,1],[3,2],[3,3],[3,4],[3,5],[3,6],[3,7],[4,2],[4,3],[4,6],[4,7],[5,2],[5,3],[5,6],[5,7],[6,2],[6,3],[0,0,3],[2,7,7]];
const expected=[[1,2,3,4,5,5,6,0],[2,2,-1,4,-1,-1,-1,-1],[2,2,-1,-1,-1,-1,-1,-1],[4,-1,-1,-1,-1,-1,-1,4],[4,-1,-1,-1,-1,-1,-1,-1],[2,2,-1,-1,5,5,-1,-1],[2,2,-1,-1,5,5,6,6]];
const rooted=[{"n":5,"a":[16,17,19,7,8],"s":2},{"n":5,"a":[24,25,19,4,8],"s":2},{"n":5,"a":[28,25,2,4,12],"s":2},{"n":5,"a":[16,1,19,7,10],"s":2},{"n":5,"a":[16,9,19,21,2],"s":2},{"n":5,"a":[28,25,18,4,8],"s":2},{"n":5,"a":[28,17,2,22,4],"s":2},{"n":5,"a":[16,17,3,7,12],"s":2},{"n":5,"a":[24,17,19,6,8],"s":2},{"n":5,"a":[24,25,3,4,12],"s":2},{"n":5,"a":[28,17,2,6,12],"s":2},{"n":5,"a":[16,9,3,5,14],"s":4},{"n":5,"a":[24,17,11,18,4],"s":2},{"n":5,"a":[28,1,18,6,10],"s":4},{"n":5,"a":[16,9,3,21,6],"s":4},{"n":5,"a":[24,17,3,22,4],"s":2},{"n":5,"a":[24,1,19,6,10],"s":2},{"n":5,"a":[28,17,18,6,8],"s":4},{"n":5,"a":[24,17,3,6,12],"s":2},{"n":6,"a":[32,1,51,39,43,2],"s":4},{"n":6,"a":[60,57,58,32,8,16],"s":4}];
function verifyDFA(){
 const states=[bad.map(()=>0)], keys=new Map([[states[0].join(""),0]]), next=[];
 for(let i=0;i<states.length;i++){let s=states[i],r=[];for(let c=0;c<8;c++){let t=s.map((x,j)=>bad[j][x]===c?x+1:x);if(t.some((x,j)=>x===bad[j].length)){r.push(-1);continue}let k=t.join("");if(!keys.has(k)){keys.set(k,states.length);states.push(t)}r.push(keys.get(k))}next.push(r)}
 let classes=next.map(()=>0);while(true){let m=new Map(),ns=next.map(r=>{let k=r.map(x=>x<0?-1:classes[x]).join(",");if(!m.has(k))m.set(k,m.size);return m.get(k)});if(ns.every((x,i)=>x===classes[i]))break;classes=ns}
 let simple=[];for(let i=0;i<next.length;i++)simple[classes[i]]=next[i].map(x=>x<0?-1:classes[x]);
 if(states.length!==57||JSON.stringify(simple)!==JSON.stringify(expected))throw Error("DFA");return {simple,start:classes[0]}
}
function perms(xs){if(!xs.length)return [[]];return xs.flatMap((x,i)=>perms(xs.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
function build(w){let a=Array(3+w.length).fill(0);a[0]=2;a[1]=4;a[2]=1;for(let i=0;i<w.length;i++){let k=i+3,c=w[i];for(let j=0;j<3;j++)if(c>>j&1)a[k]|=1<<j;else a[j]|=1<<k;for(let j=3;j<k;j++)a[j]|=1<<k}return a}
function H(a){let n=a.length,N=1<<n,d=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)d[1<<i][i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(d[s][i]){let w=a[i]&~s;while(w){let b=w&-w;d[s|b][31-Math.clz32(b)]+=d[s][i];w-=b}}return n?d[N-1].reduce((a,b)=>a+b,0):1}
function sub(a,vs){return vs.map(i=>vs.reduce((s,j,k)=>s|((a[i]>>j&1)<<k),0))}
function slack(a,z=0){let vs=a.map((_,i)=>i).filter(i=>i!==z),b=sub(a,vs),n=b.length,m=1<<n,A=vs.reduce((s,j,k)=>s|((a[z]>>j&1)<<k),0),nh=b.map((_,i)=>1<<i);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if((A>>i&1)&&!(A>>j&1)&&(b[i]>>j&1)){nh[i]|=1<<j;nh[j]|=1<<i}let W=Array(m).fill(0),d=n?0:1;for(let s=1;s<m;s++){let v=s&-s;W[s]=W[s^v]|nh[31-Math.clz32(v)];if(W[s]===m-1)d++}return H(a)-H(b)-d+1}
for(let w of bad){if(slack(build(w))<=0)throw Error("bad word");for(let i=0;i<w.length;i++)if(slack(build(w.filter((_,j)=>j!==i)))!==0)throw Error("not minimal word")}
function canonical(a,z){let vs=a.map((_,i)=>i).filter(i=>i!==z),best=Infinity,bestp;function rec(i){if(i===vs.length){let p=[z,...vs],v=0;for(let j=0;j<p.length;j++)for(let k=j+1;k<p.length;k++)v=2*v+(a[p[j]]>>p[k]&1);if(v<best){best=v;bestp=p.slice()}return}for(let j=i;j<vs.length;j++){[vs[i],vs[j]]=[vs[j],vs[i]];rec(i+1);[vs[i],vs[j]]=[vs[j],vs[i]]}}rec(0);return {key:best,a:sub(a,bestp)}}
function verifyRooted(){
 let tally=[],found=[];
 for(let n=1;n<=6;n++){let reps=new Map(),m=n*(n-1)/2;for(let mask=0;mask<1<<m;mask++){let a=Array(n).fill(0),p=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(mask>>p++&1)a[i]|=1<<j;else a[j]|=1<<i;
 // Slack is invariant under relabeling: canonicalize positive or use the class key for tally.
 let c=canonical(a,0);if(!reps.has(c.key))reps.set(c.key,c.a)
 }
 let mini=0,pos=0;for(let a of reps.values()){let s=slack(a);if(!s)continue;pos++;if(a.slice(1).every((_,j)=>!slack(sub(a,a.map((_,i)=>i).filter(i=>i!==j+1))))){mini++;found.push([n,a.join(","),s].join(":"))}}
 tally.push([n,reps.size,pos,mini])
 }
 let target=rooted.map(r=>[r.n,r.a.join(","),r.s].join(":")).sort();if(JSON.stringify(found.sort())!==JSON.stringify(target))throw Error("root basis");
 console.log("rooted tally",tally)
}
function verifySpan(dfa){
 let N=605,trans=Array.from({length:8},()=>Array.from({length:N},()=>[])),init=Array(N).fill(0n),fin=Array(N).fill(0n),off=0;
 function arc(i,j){return (i+1)%3===j}
 for(let [core,sign] of [[[0,1,2],1],[[1,2],-1]])for(let order of perms(core)){let r=order.length,P=3**(r+1),weights=Array.from({length:r+1},(_,i)=>3**i);init[off]=1n;for(let s=0;s<P;s++){let v=weights.map(x=>Math.floor(s/x)%3);let accept=!v.includes(2)&&!v.some((x,i)=>i>0&&i<r&&x===0&&!arc(order[i-1],order[i]));if(accept)fin[off+s]=BigInt(sign);for(let c=0;c<8;c++)for(let i=0;i<=r;i++){if(v[i]===0&&i>0&&(c>>order[i-1]&1))continue;let ns=i===r||(c>>order[i]&1)?1:2;trans[c][off+s].push(off+s+(ns-v[i])*weights[i])}}off+=P}
 for(let C=0;C<4;C++){let sa=!!(C&1),sb=!!(C&2);init[off+(C?12:0)]=1n;for(let m=0;m<16;m++){let seen=!!(m&1),pending=!!(m&2),da=!!(m&4),db=!!(m&8);if(!pending&&da&&db)fin[off+m]=-1n;let idx=(s,p,a,b)=>(s?1:0)+(p?2:0)+(a?4:0)+(b?8:0);for(let c=0;c<8;c++){let isA=!(c&1),adj_b=isA&&!!(c&4),adj_a=!isA&&!(c&2);let ts=trans[c][off+m];if(isA)ts.push(off+idx(true,pending,da,db||adj_b));else ts.push(off+idx(seen,false,da||adj_a,db));if(isA)ts.push(off+idx(seen,pending||!(sb&&adj_b),da,db));else if(seen||(sa&&adj_a))ts.push(off+m)}}off+=16}
 if(off!==604)throw Error("dim");init[604]=fin[604]=1n;for(let c=0;c<8;c++)trans[c][604].push(604);
 function mul(v,c){let w=Array(N).fill(0n);for(let j=0;j<N;j++)if(v[j])for(let k of trans[c][j])w[k]+=v[j];return w}
 function dot(v){let s=0n;for(let i=0;i<N;i++)if(fin[i])s+=v[i]*fin[i];return s}
 let cases=0;function short(w,v,d){if(dot(v)!==BigInt(slack(build(w))))throw Error("automaton vs literal");cases++;if(d)for(let c=0;c<8;c++)short(w.concat(c),mul(v,c),d-1)}short([],init.slice(),3);
 function gcd(a,b){return b?gcd(b,a%b):a<0n?-a:a}
 function norm(v,j){let g=0n;for(let k=j;k<N;k++)if(v[k]){g=gcd(g,v[k]);if(g===1n)break}if(g>1n)for(let k=j;k<N;k++)v[k]/=g;if(v[j]<0n)for(let k=j;k<N;k++)v[k]=-v[k];return v}
 let bs=Array.from({length:dfa.simple.length},()=>new Map()),Q=[],tests=0;
 function push(t,v){for(let j=0;j<N;j++){if(!v[j])continue;let w=bs[t].get(j);if(w){let a=w[j],b=v[j];for(let k=j;k<N;k++)v[k]=a*v[k]-b*w[k];norm(v,j);continue}norm(v,j);if(dot(v))throw Error("positive slack outside basis");bs[t].set(j,v);Q.push({t,v});return}}
 push(dfa.start,init.slice());for(let h=0;h<Q.length;h++){let {t,v}=Q[h];for(let c=0;c<8;c++){let z=dfa.simple[t][c];if(z<0)continue;tests++;push(z,mul(v,c))}}
 let ranks=bs.map(b=>b.size);if(JSON.stringify(ranks)!=="[2,2,99,2,28,26,5]"||tests!==386)throw Error("unexpected span");console.log({cases,ranks,total:Q.length,tests,allZero:true})
}
const dfa=verifyDFA();verifySpan(dfa);verifyRooted();
