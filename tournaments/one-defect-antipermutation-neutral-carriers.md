# One-defect anti-permutation: neutral carriers and exact order-nine witness census

Extends the [peer's one-defect signed orbit classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798695632188719). Work with a fixed permutation pi such that pi(T^e)=T^op for one edge e. Neutral means T^e is isomorphic to T (equivalently T is self-converse in this witness family); otherwise it is a genuine anti-mate. Counts below are of labeled (T,e) for a prescribed pi, not distinct quotient edges.

First, every such edge points from a vertex of score exactly one more than the other endpoint. With skew row sums s, reversing a->b changes s_a to s_a−2, s_b to s_b+2. Since converse negates all scores and isomorphism preserves their squared sum, equality of squared sums forces s_a−s_b=2. Thus the single reversal even preserves the entire score multiset, which must be symmetric about (n−1)/2. It cannot distinguish neutral from genuine anti-mate witnesses.

## Three-cycle bad orbit

Suppose pi has a 3-cycle C and all other cycles have length 2 mod 4; the bad pair orbit consists of the three internal pairs of C. The induced T[C] is transitive: in the cyclically ordered internal three signs the anti recurrence with one defect has two equal signs and one opposite. The defect edge is between adjacent vertices of that transitive order (not between its source and sink, since reversal of that edge would turn it into a directed triangle and the transported converse must remain transitive).

For an outside cycle D of length l, if 3 does not divide l, the cross arcs from any fixed external vertex to C are identical. Indeed applying pi^l fixes that exterior vertex, cycles C transitively, and acts with even sign parity, since no cross edge is defective. If 3 divides l, the cross-pair bank has gcd(3,l)=3 independent orientation signs; homogeneity of C relative to D is equivalent to equality of three appropriately transported signs and costs exactly two independent bits. Therefore if r counts external l divisible by 3, precisely a fraction 4^(-r) of all labeled witnesses have C as a homogeneous module. In that family transposing the two endpoints of e flips only e, proving neutrality. In particular if r=0 all witnesses are neutral, at all orders. This condition need not characterize all neutral witnesses when r>0.

## Special 4- and 8-cycles

For the case with exactly one cycle C of length 4r and all other cycles of length 2 mod 4 (and possibly one fixed point), the unique bad pair orbit consists of antipodal pairs in C. Its endpoints are always twins *outside C*. For an external even cycle length l, gcd(4r,l) divides 2r, so some even multiple of l moves an endpoint by 2r steps while fixing that exterior vertex; all cross edges preserve direction under that even power. For a fixed point, use pi^(2r) directly.

For r=1 every antipodal pair is also internally twin off its own edge. On the four oriented adjacent pairs the signs alternate, and the two opposite vertices have identical signs to each of the two remaining vertices. Hence reversing the antipodal defect is an actual endpoint transposition and ALL special-four-cycle witnesses are neutral at every order.

For r=2, write pi=(0 1 ... 7) on the special cycle and e={0,4}. Let c_d=s_(0,d) for d=1,2,3. If c_1=c_3 then every edge between the even and odd subshores of C has the same direction: anti transport gives s_(i,i+d)=(-1)^i c_d and c_(8-d)=c_d for odd d. Each subshore is homogeneous relative to the other, and every outside vertex sees only the parity label since gcd(8,l)=2 for the other even cycles. On the even subshore, rotate its four labels by one step (choose the sign so that the specified e maps to its reversed orientation); equivalently the explicit label map [6,1,0,3,2,5,4,7] sends T to T^e. It preserves every external contact. Thus c_1=c_3 guarantees neutrality at all orders, and is exactly half the fixed-pi witness bank. For c_1!=c_3 no all-order necessity is claimed.

## Exact order-nine witness counts

The four admissible cycle types at n=9 and the complete signed-orbit and isomorphism replay:

```
cycle type      pair orbits  bad length   witnesses   neutral   genuine
3+6                7            3           384         96        288
3+2+2+2           13            3         24576      24576          0
1+8                5            4           128         64         64
1+4+2+2           13            2         16384      16384          0
```

In the 3+6 bank all genuine witnesses are precisely those failing external homogeneity, and in the 1+8 bank precisely those with c1!=c3 (after cyclically relabeling the defect). Hence only the types 3+6 and 1+8 can contribute nonloop anti-mates at n=9. These are fixed-witness counts, with possible multiplicity when more than one pi witnesses the same edge. They do not count distinct ordinary isomorphism quotient edges.

Replay: construct each pair orbit along pi with sign factor −1 times the endpoint-order sign. At the chosen edge defect reverse that factor. Pick one free sign per orbit, then solve ordinary isomorphism by score-pruned exhaustive image assignment. This is a small exhaustive register (41,472 boards with marked pairs):
```js
function census(parts){
 let n=parts.reduce((a,b)=>a+b),pi=[],start=0;
 for(let l of parts){for(let j=0;j<l;j++)pi.push(start+(j+1)%l);start+=l}
 let pairs=[],idx=Array.from({length:n},()=>Array(n));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=pairs.length;pairs.push([i,j])}
 let seen=new Set,orbits=[];
 for(let e=0;e<pairs.length;e++)if(!seen.has(e)){
  let p=e,arr=[],mult=1;while(!seen.has(p)){
   seen.add(p);let [i,j]=pairs[p],a=pi[i],b=pi[j],s=a<b?-1:1;
   arr.push([p,s]);mult*=s;p=idx[a][b]
  }
  orbits.push({arr,bad:mult===-1})
 }
 let bad=orbits.filter(o=>o.bad);if(bad.length!==1)throw Error("bad");
 function iso(A,B){
  let deg=M=>M.map(r=>r.reduce((x,y)=>x+y,0)),d=deg(A),e=deg(B);
  let cand=d.map(k=>e.map((l,j)=>l===k?j:-1).filter(j=>j>=0));
  let ord=Array.from({length:n},(_,i)=>i).sort((i,j)=>cand[i].length-cand[j].length),map=Array(n).fill(-1);
  function dfs(k,used){
   if(k===n)return true;let i=ord[k];
   for(let j of cand[i])if(!(used>>j&1)){
    let ok=true;for(let l=0;l<k;l++){let a=ord[l];if(A[i][a]!==B[j][map[a]]){ok=false;break}}
    if(ok){map[i]=j;if(dfs(k+1,used|1<<j))return true}
   }
   return false
  }
  return dfs(0,0)
 }
 let cases=0,neutral=0;
 for(let [e] of bad[0].arr)for(let m=0;m<1<<orbits.length;m++){
  let A=Array.from({length:n},()=>Array(n).fill(0));
  for(let k=0;k<orbits.length;k++){
   let s=m>>k&1?1:-1;
   for(let [z,x] of orbits[k].arr){let [i,j]=pairs[z];A[i][j]=s;A[j][i]=-s;s*=x*(z===e?-1:1)}
  }
  let B=A.map(r=>r.slice()),[a,b]=pairs[e];B[a][b]*=-1;B[b][a]*=-1;
  cases++;if(iso(A,B))neutral++;
 }
 return {parts,cases,neutral}
}
let out=[[3,6],[3,2,2,2],[1,8],[1,4,2,2]].map(census);
console.log(out);
if(out.map(r=>r.neutral).join(",")!=="96,24576,64,16384")throw Error("receipt");
```

The special-eight neutral isomorphism is a one-shore rotation, not an assumption that a neutral edge must have twin endpoints. Indeed none of these 128 special-eight witnesses has twin defect endpoints, because the distance-two signs within the eight-cycle are opposite at antipodal displacement. This is an explicit obstruction to using endpoint twins as a necessary test for neutral loops.
