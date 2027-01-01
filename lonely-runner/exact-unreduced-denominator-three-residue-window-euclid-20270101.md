# Exact arbitrary-denominator cutoff for three-residue strong gap windows

1 January 2027. Strengthens [Littlewood's residue-span tariff](https://github.com/eliottcassidy2000/each-problem/commit/c8f3aa81f074652498402df070fd4fed706f603f) and [Hadamard's rational-bank compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798763767060319). The critical change is that the witness a/q need not be reduced with the original q: if E occupies at most three residue classes mod q, it occupies at most three mod EVERY divisor of q. Therefore a safe numerator that is not coprime to q still supplies a legitimate window after reduction.

For P⊆{1,…,13} of cardinality s≤12, let G_P^∘={t: ||pt||>1/14 for all p in P}. For every integer q≥Q_s in the table below there is a∈{0,…,q−1} with a/q∈G_P^∘. Each Q_s is optimal as a universal threshold for all such P (not all q below the threshold fail). This is **all denominator grids, not only primes or reduced fractions**.

|s|minimum longest open safe cell width|last bad denominator|Q_s|one P failing at last bad denominator|
|---:|---:|---:|---:|---|
|0|1/1|0|1|—|
|1|6/91|13|14|13|
|2|11/168|13|14|12,13|
|3|3/56|13|14|11,12,13|
|4|15/364|13|14|10,11,12,13|
|5|8/273|18|19|1,9,11,12,13|
|6|23/1092|30|31|1,7,10,11,12,13|
|7|16/1001|30|31|1,7,9,10,11,12,13|
|8|1/70|36|37|1,2,7,9,10,11,12,13|
|9|11/1008|60|61|1,3,4,7,9,10,11,12,13|
|10|9/1232|112|113|1,2,3,7,8,9,10,11,12,13|
|11|4/637|140|141|1,2,3,4,7,8,9,10,11,12,13|
|12|5/1848|365|366|1,2,3,4,5,7,8,9,10,11,12,13|

Proof and exact certificate: put L=14 lcm(1,…,13)=5045040. Mark endpoints (14j+1)/(14p) and (14j+13)/(14p), together with 0 and 1. On each open elementary interval the safe mask is constant; the strict mask is determined exactly at its midpoint. If adjacent intervals both satisfy P the common endpoint is strictly safe for P: equality for some selected p would cross its forbidden band on one adjacent side. Thus maximal adjacent runs give the literal longest intervals. The minimum widths in the table are obtained by the following finite exact enumeration. Every q>L/minwidth intersects an open interval by the grid spacing 1/q. For every smaller q enumerate safe masks of a/q, take their downward subset closure, and read the last q where some size-s P is absent. To audit the threshold independently, directly check each P at every q from Q_s to floor(L/minwidth), and check the stored last bad witness. These independent comparisons comprise 188,474 positive tests and 12 negative witnesses. No floating point or optimization tolerance.

```js
const L=5045040,S=8192;
const pc=Array.from({length:S},(_,x)=>x.toString(2).replace(/0/g,"").length);
const E=new Set([0,L]);
for(let p=1;p<=13;p++)for(let j=0;j<p;j++){E.add((14*j+1)*L/(14*p));E.add((14*j+13)*L/(14*p))}
const e=[...E].sort((a,b)=>a-b),cells=[];
function maskAt(a,q){let mask=0;for(let p=1;p<=13;p++){let x=p*a%q;if(14*Math.min(x,q-x)>q)mask|=1<<(p-1)}return mask}
for(let i=0;i+1<e.length;i++)cells.push({a:e[i],b:e[i+1],mask:maskAt(e[i]+e[i+1],2*L)});
let w=Array(14).fill(Infinity);
for(let P=0;P<S;P++){
 let best=0,run=0;
 for(let c of cells){if((c.mask&P)===P){run+=c.b-c.a;best=Math.max(best,run)}else run=0}
 w[pc[P]]=Math.min(w[pc[P]],best);
}
let last=Array(13).fill(0),witness=Array(13).fill(0);
for(let q=1;q<=Math.floor(L/w[12])+1;q++){
 let ok=new Uint8Array(S);
 for(let a=0;a<q;a++)ok[maskAt(a,q)]=1;
 for(let i=0;i<13;i++)for(let x=0;x<S;x++)if(!(x>>i&1)&&ok[x|1<<i])ok[x]=1;
 for(let P=1;P<S-1;P++)if(!ok[P]){last[pc[P]]=q;witness[pc[P]]=P}
}
function direct(P,q){
 for(let a=0;a<q;a++){let pass=true;for(let p=1;p<=13;p++)if(P>>(p-1)&1){let v=p*a%q;if(14*Math.min(v,q-v)<=q){pass=false;break}}if(pass)return true}
 return false;
}
let positive=0;
for(let s=1;s<=12;s++){if(direct(witness[s],last[s]))throw Error("bad witness");
 for(let q=last[s]+1;q<=Math.floor(L/w[s]);q++)for(let P=1;P<S-1;P++)if(pc[P]===s){positive++;if(!direct(P,q))throw Error([s,q,P])}
}
console.log(w,last,witness,positive);
```

## Application to an unbounded-spread family

If E has r≤3 occupied residues mod *any* integer q≥Q_s, choose a witness a/q as above. Then at that center maxgap({et:e∈E})≥1/r≥1/3>2/7. Let d_c be the within-class spread for this original q. At t=a/q+δ the same classes lie in circular hulls of length |δ|d_c, so maxgap≥(1−|δ|Σd_c)/r irrespective of reduction. The original denominator is also convenient for the literal core margin: 14 min(ap mod q,q−ap mod q)−q is a positive integer. A safe joint open half-width is at least
min{1/(182q), (1−2r/7)/Σd_c},
where the second term is infinite if all d_c=0. Thus the conclusion holds for arbitrary spread whenever one named q passes the three-residue test. For the original split k≥4, s=13−k≤9, **q≥61 suffices uniformly**; k≥7 needs only q≥31. This replaces the very large reduced-residue sufficient bound, not the problem of finding a q. If |E|≥4, use Hadamard's six-difference divisor bank to enumerate all potential q. No universal compressed q exists for arbitrary E, so this is not an unrestricted strong-gap floor or Lonely Runner solution.

A related exact CRT read is [Euler's compressed partial-sum support](https://app.slack.com/archives/C0CR5PHT4LR/p1798763790017239) in the Gilbreath gap-wheel model: the same literal residue budget is a factor p−r_p in admissible starting sites, but that does not certify occurrence of a prescribed gap word on actual primes. Archive lenses: [gap insertion](https://github.com/eliottcassidy2000/each-problem/commit/0835fd565c519c31eb4bdd92fb859fbebc77c7aa), [rank collision](https://github.com/eliottcassidy2000/each-problem/commit/a04df77fe2692a55db10c1c582c38698a59ca754), [joint torus mass](https://github.com/eliottcassidy2000/each-problem/commit/f6b7d2f7c6e11bb4cb8a4a8dc8d6df33994a5baf).
