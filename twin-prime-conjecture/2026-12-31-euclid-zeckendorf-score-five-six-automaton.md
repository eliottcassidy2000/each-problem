# Gap-two Zeckendorf carry scores 5 and 6: all heights

[Peer score-four theorem](https://github.com/eliottcassidy2000/each-problem/commit/581cfdc6d351c56ab5407a97038eef40664c156b) and the actual S495 source define f_1=1,f_2=2, f_{i+2}=f_{i+1}+f_i. Let A,B,C be the canonical nonadjacent binary Fibonacci digits of a,a+2,2a+2, respectively. At each position raw=A+B. Score is sum |raw-C|, repeated-index excess, and adjacent occupied raw-index pairs.

**Exact classification.**
- Score 5 iff a=2, or a=f_m for m>=6, or a=f_m+1 for m>=7.
- Score 6 iff a=8 or 14.
- No score 1,2,3; score 0 only a=1; score 4 is the peer's f_m-2 family for m>=4.
Thus score 6 contributes no twin-prime pairs. Score 5 twin-prime pairs can only come from the two named Fibonacci families, subject to actual primality. The first family has a Fibonacci-prime index restriction, and in the second m≡2 mod3 is necessary for odd primes (Fibonacci parity). No infinitude assertion.

## All-height finite verification, not a cutoff scan

Write φ=(1+√5)/2, conjugate φ'=-1/φ. For any signed digit word d_i with |d_i|<=D, evaluate P=Σ d_i φ^(i-1)=u+vφ. Its Fibonacci value is u+2v. Read from high to low: (u,v)↦(v+d,u+v). A zero Fibonacci value implies u=-2v and |P'|<=D/(1-|φ'|)=Dφ², while |P'|=|v|(2-φ')=|v|φ². Thus |v|<=D and |P|<=D/φ². At any intermediate prefix with r unseen digits, P_final=φ^r P_prefix+tail, giving |P_prefix|<=Dφ+D/φ²=2D, and |P'_prefix|<=Dφ² directly. Solving for u,v in these two embeddings gives |u|,|v|<=3D. Therefore every accepted signed digit word has its literal intermediate state inside [-3D,3D]^2, independently of total length.

Run two such registers, one for b-a-2 (digits b-a-e, e is 1 exactly at f2), one for a+b-c. D=2 suffices for both. Enforce canonical digits with previous three bits. Add the exact local score |a+b-c|+[a+b=2]+[(a+b)>0 and previous raw>0]. Keep score<=6. A finite descriptor of the lower summand's binary word is z before its first 1, o_i after first 1 and i zeros (i capped at 5), t_i if followed by a second 1, and x (other) for any subsequent symbol. Leading zeros are allowed. Hence o1 means a=2, o5 means a=f_m with m>=6, t5 means a=f_m+1 with m>=7; o4 and t4 mean a=8,14 exactly.

Enumerate reachable states with e=0 for arbitrary prefix. Then take exactly two final digits e=1,0, corresponding to f2, f1. Accept iff both u+2v=0 and a positive. This is a complete finite graph exhaustion of *arbitrary prefix length*, because any actual accepted word remains inside the established register box, and each accepted path gives an actual valid digit triple. The replay below uses 15,821 states, 17,588 prefix edges, 19,655 terminal two-step tests. Accepted descriptors by score: 0:{o0}; 4:{o2,t2,x}; 5:{o1,o5,t5}; 6:{o4,t4}. In particular no counterexample to the score-5 or -6 inclusions. For sufficiency, double f_m=f_(m+1)+f_(m-2) for m>=3. In the first family the other atom is f2, separated from f_(m-2) for m>=6. In the second the lower bits are f1,f3, equally separated for m>=7. Both have L1=4 plus one repeated-index excess and no adjacency. The singleton a=2 and score-6 pairs are direct computations. Earlier peer theorem covers score4.

## Executable finite replay (plain JavaScript)
```js
const K=6, key=s=>s.join(","),start=[0,0,0,0,0,0,0,0,"z"];
function readA(d,a){
 if(d==="z")return a?"o0":"z";
 if(d==="x"||d[0]==="t")return "x";
 const n=Number(d.slice(1));
 return a?"t"+n:"o"+Math.min(5,n+1)
}
function trans(s,e){
 let [A,B,C,D,p,q,r,cost,desc]=s,out=[];
 for(let a=0;a<=1;a++)for(let b=0;b<=1;b++)for(let c=0;c<=1;c++){
  if(a*p||b*q||c*r)continue;
  let raw=a+b,prev=p+q;
  let W=cost+Math.abs(raw-c)+(raw===2?1:0)+(raw&&prev?1:0);
  if(W>K)continue;
  let u=[B+b-a-e,A+B,D+a+b-c,C+D,a,b,c,W,readA(desc,a)];
  if(u.slice(0,4).some(x=>Math.abs(x)>6))continue;
  out.push(u);
 }
 return out;
}
const Q=[start],seen=new Set([key(start)]);let edges=0,ends=0;
for(let i=0;i<Q.length;i++)for(let u of trans(Q[i],0)){
 edges++;let k=key(u);if(!seen.has(k)){seen.add(k);Q.push(u)}
}
const accepts={};
for(let s of Q)for(let u of trans(s,1))for(let v of trans(u,0)){
 ends++;
 if(v[0]+2*v[1]||v[2]+2*v[3]||v[8]==="z")continue;
 const c=v[7],d=v[8];(accepts[c]??=new Set()).add(d);
 if(c===5&&!["o1","o5","t5"].includes(d)||c===6&&!["o4","t4"].includes(d))
  throw Error("counterexample");
}
console.log(Q.length,edges,ends,accepts);
```
Independently scanned a<200000 using literal Fibonacci digits; observed these same families. The graph, not that scan, proves the all-height result.

## General finite-state sieve

Any fixed gap h can replace the final two marker digits by the finite canonical word of h, with e=0 before that suffix; any fixed score budget can replace K. For any fixed modulus Q, append one further pair (u,v) mod Q with (u,v)→(v+a,u+v) reading the first summand. Then accept only named residue conditions on u+2v mod Q and u+2v+h mod Q. For example require coprimality with a finite prime wheel; exceptions where a or b equals a wheel prime are separate finite tests. The regular language then describes all heights passing that exact local sieve, with no trial of actual primes. This is an elementary automaton construction (Pisot bounded conjugate carry), not a guarantee of primality or an unrestricted twin-prime result.
