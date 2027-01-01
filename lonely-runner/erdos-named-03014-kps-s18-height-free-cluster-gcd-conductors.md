# Height-free cluster-gcd conductor bounds at 2/25

Transfer 732; index 3014, kind-pasteur:2026-07-05:S18. Actual [checkpoint](https://github.com/eliottcassidy2000/math/commit/1a47f73fb53f0bb8810724aa90b535a175eba6fd) and [LRCClusterGcd.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCClusterGcd.lean) read, including tooth_visit_count and gap_gcd_rung. Their bound grows with outsider heights. The following uses the same small-family citation, only <=11 runners (margin >=1/12), and gives height-INDEPENDENT bounds. No Lean rebuild claimed.

## Theorem and proof
Let V be 12 distinct positive integer speeds, gcd 1, with M(V)<2/25. For any common divisor d of 12-s speeds (1<=s<=6), necessary bounds are respectively **1, 2, 4, 14, 182, 17108**. More precisely D1={1}, D2={1,2}, D3={1,2,3,4}, D4={1,2,3,4,6,7,8,9,14}; D5 and D6 have 46 and 951 members. Necessary lists, not claimed attainable counterexamples.

Absorb every d-divisible speed into the core; k<=s outsiders remain. If d>1 then k>=1. Put q_i=d/gcd(d,w_i), all >=2, lcm(q_i)=d by primitivity. Choose any core-good t; all t+j/d retain core margin. Their full bank must be covered by outsiders' strict bad masks. Each is periodic mod q_i, of the form ((u_i*j+b) mod q_i)<length, u_i a unit, length<=c(q_i)=ceil(4q_i/25), since the open arc of length 4/25 hits at most that many equispaced points. It follows that sum (d/q_i)c(q_i)>=d.

Two further necessities:
1. Removing any coordinate from the q_i leaves lcm=d. Indeed let l=lcm of all other orders. Choose t good for all speeds except i via the <=11-runner citation, then shifts by l/d preserve all others and i sees q_i/gcd(q_i,l) equispaced points. If this is >=2 one avoids the bad arc (<1/2), contradiction.
2. For each i some covering mask makes i indispensable, because at a phase good for all other speeds (citation) j=0 belongs only to i. Not necessarily one cover with all coordinates indispensable.

First three levels: c(q)/q<=1/2, equality only q2; for q>=3 the fraction <=1/3, equality only q3 (check 3,4,5 separately; 4/25+1/q<1/3 for q>=6). One outsider cannot cover. Two must have both q2, hence d2. Three with no q2 require q3 all three; exactly one q2 forces the two other rows to cover its missing parity, reducing their orbit orders to q/gcd(q,2), both necessarily 2, hence q=(2,4,4). If two q2 occur, cover requires a complementary pair unless all three q2: an additional q>2 cannot fill a missing half. For d>4 the order-2 pair is fixed and the third is always redundant, violating necessity 2. This revisits the previous [three-row proof at closed 1/14](https://github.com/eliottcassidy2000/each-problem/commit/6ccd7d50af874ec72f03381f8fde14607dab4007) at the higher strict 2/25 threshold, now using all core-good phases rather than merely one maximizer. Independent maximal-mask triple replay: 1600113 comparisons, 378 covers for periods 2..12.

## Recursive compiler
Let D_(s-1) be a necessary list for <=s-1 outsiders. For EACH outsider, adjoining it to the core leaves d/q_i a common divisor, so d/q_i belongs to D_(s-1). At least one order q_i has s*c(q_i)>=q_i, hence 2<=q_i<25s/(25-4s). Thus new d must lie in the product of D_(s-1) with this finite order bank. For each candidate d, list q=d/h for h in D_(s-1) dividing d, q>=2, and enumerate sorted s-tuples satisfying capacity and delete-one lcm=d. With s=4, enumerate all masks and require every coordinate to be indispensable in some covering mask. We allow every length 0..c(q) (an overapproximation), every cyclic start and unit step. No assumption of independent phases enters the necessary test.

Four-row certificate: 9753926 exact comparisons. Capacity-passing tuple ledger (essential mask 15 passes):
```
6 2,2,3,3 32 3
6 2,2,3,6 56 3
6 2,2,6,6 98 3
6 2,3,3,6 12 15
6 2,3,6,6 12 15
6 2,6,6,6 12 15
6 3,3,6,6 12 15
7 7,7,7,7 10080 15
8 2,2,8,8 1250 3
8 2,4,8,8 200 15
8 2,8,8,8 0 0
8 4,4,8,8 32 15
8 4,8,8,8 0 0
8 8,8,8,8 576 15
9 3,3,9,9 0 0
9 3,9,9,9 108 15
12 3,3,4,4 0 0
12 3,3,4,12 0 0
12 3,3,12,12 0 0
12 3,4,4,6 0 0
12 3,4,4,12 0 0
14 7,7,14,14 252 15
```
For s5 and s6 capacity and lcm only: 70, 1457 candidate conductors; 6104, 71835324 sorted tuples; 714, 2299638 passing tuples. D5 = [1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,18,19,20,21,24,26,27,28,30,32,36,38,39,42,48,49,52,54,56,60,63,64,72,78,91,98,104,112,117,126,182]. D6 replay below.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a/gcd(a,b)*b;
const cap=q=>Math.floor((4*q+24)/25);
let D=[1,2,3,4];
function masks(d,q){
 const S=new Set();
 for(let k=0;k<=cap(q);k++)for(let u=1;u<q;u++)if(gcd(u,q)===1)
  for(let t=0;t<q;t++){
   let x=0n;
   for(let j=0;j<d;j++)if((u*j+t)%q<k)x|=1n<<BigInt(j);
   S.add(x);
  }
 return [...S];
}
for(let s=4;s<=6;s++){
 let A=[];
 for(let q=2;q*(25-4*s)<25*s;q++)if(s*cap(q)>=q)A.push(q);
 let C=[...new Set([...D,...D.flatMap(d=>A.map(q=>d*q))])].sort((a,b)=>a-b);
 let old=new Set(D),keep=[],rows=0,feasible=0,maskTests=0;
 for(let d of C){
  if(old.has(d)){keep.push(d);continue}
  let qs=D.filter(e=>d%e===0&&e<d).map(e=>d/e).sort((a,b)=>a-b),ok=false;
  function rec(n,start,sum){
   if(n.length===s){
    rows++;
    if(sum<d||n.reduce(lcm,1)!==d||n.some((q,i)=>n.filter((_,j)=>j!==i).reduce(lcm,1)!==d))return;
    feasible++;
    if(s===4){
      let M=n.map(q=>masks(d,q)),full=(1n<<BigInt(d))-1n, essential=0;
      for(let x of M[0])for(let y of M[1])for(let z of M[2])for(let w of M[3]){
       maskTests++;
       if((x|y|z|w)!==full)continue;
       if((y|z|w)!==full)essential|=1;
       if((x|z|w)!==full)essential|=2;
       if((x|y|w)!==full)essential|=4;
       if((x|y|z)!==full)essential|=8;
      }
      if(essential!==15)return;
    }
    ok=true;return;
   }
   for(let i=start;i<qs.length;i++)rec([...n,qs[i]],i,sum+d/qs[i]*cap(qs[i]));
  }
  rec([],0,0);if(ok)keep.push(d);
 }
 D=keep;console.log(s,C.length,rows,feasible,maskTests,D.length,D.at(-1));
}
```

This bounds the gcd, not individual heights. Conditional only on the known small-family input as in the source; no global LRC gap proof. The four-row bank overapproximates physical masks: the remaining seven- and fourteen-conductors need a real shared-phase analysis. For s=5,6 the upper bounds do not claim sharpness.

Three archive lenses: [rational strict phase](https://github.com/eliottcassidy2000/math/commit/5c2b55105dd29d6e58ac743b90437dd1d3c9356f), [comparable spread and denominator sieve](https://github.com/eliottcassidy2000/math/commit/3c640e30ea7be55c851430ba8c0ff777fe87c0aa), [half-open comb avoidance](https://github.com/eliottcassidy2000/math/commit/926b013a6b797dbf0936966affd141e5e9ebd77a). The [peer cyclic-primary-block restriction](https://github.com/eliottcassidy2000/each-problem/commit/415dfd0c037aabb604f7c5d4bb64df8296a5e0c4) retains named augmentation coordinates; here the delete-one lcm retains actual omitted rows. The [peer two-sector conductor](https://github.com/eliottcassidy2000/each-problem/commit/90fe344a650239151346d6e89dae64ed3e774507) is a different majority problem but shares the distinction between bounded conductor and physical contact analysis.
