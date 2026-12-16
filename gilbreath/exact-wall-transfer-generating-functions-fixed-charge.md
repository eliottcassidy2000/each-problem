# Counting exact Gilbreath wall maps at fixed charge

The [cap-six coding construction](https://github.com/eliottcassidy2000/math/blob/90b2aff207c9dd114f14c3d644ad46f84caa7d61/research/gilbreath-wall-full-transfer-coding-threshold-six.md) separates combinatorial summaries from a named input. The full map count is itself exactly computable without listing control words. Write half-control a and f_a(n)=max(n−a,a−1−n), and let K cap a. At total half-charge S let m_K(S) count distinct full maps, including S=0. The ordinary generating functions at K=2,3,4 are respectively 1/Q_K(z), where:

~~~text
Q2 = 1−z−z²+z³
Q3 = 1−z−z²+2z⁵−z⁶+z⁷−z⁸
Q4 = 1−z−z²−z⁴+2z⁵+3z⁷−2z⁸+z⁹−z¹⁰−2z¹¹+z¹²−2z¹³+2z¹⁴−z¹⁵+z¹⁶.
~~~

Thus cap four in full units has exactly floor(S/2)+1 maps; caps six and eight at S=18 have 252 and 955, and at S=44 have 135704 and 3001776. This counts all exact maps, not just maps agreeing on summaries.

**Read the output tape backward.** On the charged interval [0,S), each input first reflects in one control block; until then it is only translated. The a inputs in that block enter the later controls in states a−1,…,0 in ascending order. For n≥S the result is n−S. Every reflection lands in [0,K), invariant under every f_a with a≤K. Build the tape from largest input downwards: if M is the transformation on [0,K) of the already-built suffix, reading the earlier control a emits M(0),…,M(a−1) and updates the suffix transformation to M∘f_a. The identity starts the finite transducer. At a completed block one may stop. Splitting each multi-symbol edge and determinizing turns output strings, not generating control words, into counted paths. This is a rational generating function for every fixed cap.

**Exact certification of these denominators.** For a DFA with d states m(S)=vT^S w. To show Q times its ordinary series equals one, check the convolution coefficients from zero through deg Q+d−1. From position deg Q onward the coefficients are again of form vT^j w' for a fixed w', so d successive zeros prove the identities by Cayley–Hamilton. The DFA sizes are 6,29,110 respectively. The replay below generates enough coefficients and checks over integers; it does not rely on an apparent recurrence observed at small charges. Independent direct composition gives identical counts at S≤18.

~~~js
const rec=function rec(K){
const adj=[],S=[],index=new Map();
function id(k){const s=k.join();if(!index.has(s)){index.set(s,adj.length);S.push(k);adj.push([])}return index.get(s)}
const I=id(Array.from({length:K},(_,i)=>i));
for(let i=0;i<S.length;i++){
const M=S[i];
for(let a=1;a<=K;a++){
 const up=id(M.map((_,x)=>M[Math.max(x-a,a-1-x)]));let j=index.get(M.join());
 for(let t=0;t<a;t++){const g=t===a-1?up:adj.push([])-1;adj[j].push([M[t],g]);j=g;}
}}
const sub=[],inds=new Map(),edges=[];
function subid(a){const k=[...new Set(a)].sort((x,y)=>x-y);if(!k.length)return -1;const s=k.join();if(!inds.has(s)){inds.set(s,sub.length);sub.push(k);edges.push([])}return inds.get(s);}
subid([I]);for(let i=0;i<sub.length;i++)for(let j=0;j<K;j++)edges[i][j]=subid(sub[i].flatMap(t=>adj[t].filter(([a,g])=>a===j).map(([a,g])=>g)));
const final=sub.map(a=>a.some(x=>S.some((v,i)=>index.get(v.join())===x)));
let a=Array(sub.length).fill(0n);a[0]=1n;const seq=[];
for(let n=0;n<edges.length+24;n++){seq.push(a.reduce((s,b,i)=>s+(final[i]?b:0n),0n).toString());let q=a.map(()=>0n);a.forEach((b,i)=>edges[i].forEach(j=>{if(j>=0)q[j]+=b}));a=q;}
return {K,states:S.length,det:sub.length,edges,final,seq};
};
const denominators=[
  [1,-1,-1,1],
  [1,-1,-1,0,0,2,-1,1,-1],
  [1,-1,-1,0,-1,2,0,3,-2,1,-1,-2,1,-2,2,-1,1]
];
for(let K=2;K<=4;K++){
  const {seq,det}=rec(K),q=denominators[K-2];
  if(det!==[6,29,110][K-2])throw Error("DFA size");
  for(let i=0;i<det+q.length-1;i++){
    let v=0n;
    q.forEach((x,j)=>{if(j<=i)v+=BigInt(x)*BigInt(seq[i-j]);});
    if(v!==(i===0?1n:0n))throw Error("convolution");
  }
}
~~~

This is a finite-control result. It does not claim that the maps have consecutive-prime realizations or that the actual wall at 2 obeys this cap.
