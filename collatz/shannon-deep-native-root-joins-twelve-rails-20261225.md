# Twelve actual dyadic survivor rails: extend native forward roots beyond four

Peer-triggered follow-up (outside chronological rotation). Builds directly on [Hadamard's first-two-root bank and CRT refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798182641899029), [Euler's fourth-root native join](https://github.com/eliottcassidy2000/each-problem/commit/5a3c46bdb96819dbfdb6a259cb8c0af39c277701) and the [12 deep replacements of the 35-class dyadic ledger](https://github.com/eliottcassidy2000/each-problem/commit/643a538dead323320cafb6f6faf22a14ecedbd4a).

**Result:** the exact upper density of undispatched least-positive-counterexample profiles is at most

    116375431389767656637968800821117357490353 /
    16092817503733813947007961914233236647575552
    = .007231513770833884 < .007232.

This is below **0.7232% of odd starts**. The new gain over the peer's .007449759805728852 is .00021824603489496816, from only twelve physical dyadic classes and retaining all other bounds. This is not a density theorem for convergence or divergence, nor an existence statement about residual seeds.

## Native prefix and reverse carry

On each named rail n=2^(m+1)q−1, q≡q0 mod2^(v+1), write n=2^L t+B with L=m+v+2 and B=2^(m+1)q0−1. For h≤L the first h shortcut steps are uniform on the whole ray; write the named endpoint

    Y=2^(L−h)3^r t+b,

where r is the number of odd steps. Compute b by the actual shortcut recurrence from B. Fix a total reverse shortcut horizon H=28. Compose reverse odd blocks I_e(z)=(2^e z−1)/3 (e−1 even inverse steps, then an odd inverse). A reverse prefix has E total letters and k odd inverses. Its slope in t is 2^(L−h+E)3^(r−k). Strict slope below the starting n means

    2^E 3^r < 2^h 3^k.

Whenever this holds, the seed is positive and strictly below n for all sufficiently large t in its actual integrality cylinder. Finitely many excluded t do not affect the profile-density bound. Every earlier division is integral by construction; reverse positivity follows from the eventual positive final seed (a nonpositive intermediate cannot later become positive by the inverse operations). Thus every accepted ray is an actual smaller native join, not just a slope comparison. Prune when even all remaining letters odd cannot attain a strict slope crossing.

Keep the carry K=current reverse prefix value at t=x, the residue x modulo 3^max(k−r,0). For k<r, the coefficient is divisible by 3: next odd inverse is legal iff z=2^e K−1 is a multiple of 3, then K'=z/3, x unchanged. For k≥r, choose the unique j∈{0,1,2} such that

    z + 2^(L−h+E+e) j ≡0 mod3.

Then x'=x+j 3^(k−r), K'=[z+2^(L−h+E+e)j]/3. Transform the new cylinder into n≡2^L x'+B mod3^(k+1−r). Discard if it lies in any prior accepted cylinder (including n≡2 mod3). All its descendants stay covered, so no new mass is lost. If the previous forward step was odd, the e=1 inverse retraces that step; if even, all e>=2 retrace it by their first even inverse. Thus only start e≥2 at a root after odd steps, or e=1 after even steps. A root after an even step with b≠2 mod3 in r>0 has no new odd inverse. These omissions are safe because any reversed last forward edge is covered using the preceding actual root with one fewer reverse letter. We only need the accepted union, not the count of all words. At root 0, all e allowed.

## Exact results

The universal roots 0,1,2 reproduce the peer's counts 51,948,886; 56,695,117; 56,819,564, all with denominator 3^18=387,420,489 (counting the gate disjoint from n=2 mod3). Roots through four alone reproduce Euler's phase-specific totals 67,950,476 (11 mod16), 56,822,174 (7 mod16), and 56,822,255 (15 mod16). The exact targeted extensions below use all forced roots through L for each rail; the last column is extra over its respective root-four bank.

|m|v|L|B|union numerator at 3^18|additional numerator|
|---:|---:|---:|---:|---:|---:|
|1|2|5|27|67965209|14733|
|2|2|6|39|67954688|11132514|
|4|2|8|159|67578167|10755912|
|5|2|9|447|67578167|10755912|
|6|2|10|639|67578167|10755912|
|2|4|8|71|68053960|11231786|
|7|2|11|1791|66783412|9961157|
|3|4|9|47|67962626|11140371|
|4|4|10|31|67578887|10756632|
|5|4|11|703|67578167|10755912|
|8|2|12|2559|66783412|9961157|
|6|4|12|3199|67578167|10755912|

The largest new contribution is (2,2): fifth root raises the union to 67,953,077 before the sixth gives 67,954,688. The first cooling/odd junction in many higher rails gives the bulk of the extra mass; not merely another odd step. No row has universal acceptance. The old dyadic gate is used at its published depths 22 for first two rows, 20 otherwise.

## Exact CRT ledger

Let B0=1177343223137756170655170526462005/124615124604835863084731911901282304 and R=1004790/(6*96*8388608), exactly as in the deep replacement proof. Restore the overlap R and then multiply by (1−3*56819564/(2*3^18)). This yields .007531593136138682 before roots 3,4. The peer's partition masses after the mod3 filter and before the deeper bank are (6257606656,5811224576,18430551040)/(3*2^40), for 11,7,15 mod16. Multiply by 3/2 and the corresponding extra (11130912,2610,2691)/3^18 and subtract to reproduce .007449759805728852.

For each of our twelve disjoint exact (m,v) classes the *unfiltered* dyadic surviving mass is bad2/2^(m+v+D+2). The additional ternary mass E from the last column is disjoint from n=2 mod3 and all root≤4 accepted cylinders. Hence the further decrement is exactly

    sum bad2*E / (2^(m+v+D+2)*3^18)

with each D and bad2 inherited unchanged. Countable refinements in the old second-seam gate have vanishing tail, so multiplying these dyadic factors by ternary fractions is exact by CRT. This is not independence of orbit parity. The sum is 90788076941257/415989582513831936; subtract from the exact peer bound to get the displayed result. No other class, m tail, or mod3 overlap is claimed as a new gain.

## Literal replay (JavaScript)

```js
const H=28,P=Array.from({length:H+1},(_,i)=>3**i),U=Array.from({length:64},(_,i)=>2**i),Pbig=P.map(BigInt),Ubig=U.map(BigInt);
function mod(a,m){return (a%m+m)%m}
let base=Array.from({length:H+1},()=>new Set);
function bank(sets,{L,h,r,b,B,prev}) {
 const hit=Array.from({length:H+1},(_,E)=>Array.from({length:H+1},(_,k)=>Ubig[E]*Pbig[r]<Ubig[h]*Pbig[k]));
 const prune=Array.from({length:H+1},(_,E)=>Array.from({length:H+1},(_,k)=>k+H-E<=H&&!hit[H][k+H-E]));
 let universal=false;
 const cov=(x,d)=>{if(x%3===2&&d>=1)return true;for(let j=1;j<=d;j++)if(sets[j].has(x%P[j]))return true;return false};
 function rec(k,E,K,x){
  if(hit[E][k]){let d=Math.max(k-r,0);if(!d){universal=true;return};let nn=mod(U[L]*x+B,P[d]);if(!cov(nn,d))sets[d].add(nn);return}
  if(E===H||prune[E][k]||universal)return;
  let lo=k===0&&prev==="O"?2:1,hi=k===0&&prev==="E"?Math.min(1,H-E):H-E;
  for(let e=lo;e<=hi;e++){let EE=E+e,z=U[e]*K-1,kk=k+1;
   if(k<r){if(z%3!==0)continue;rec(kk,EE,z/3,x);}
   else {let d=k-r,j=mod(-(z%3)*((EE+L-h)%2?2:1),3),xx=x+j*P[d],nn=mod(U[L]*xx+B,P[d+1]);if(cov(nn,d+1))continue;
    let kz=z+U[EE+L-h]*j;if(!Number.isSafeInteger(kz))throw Error("unsafe");rec(kk,EE,kz/3,xx);}
  }
 }
 rec(0,0,b,0);return universal;
}
function mass(sets){let deep=0,hist=Array(H+1).fill(0);for(let d=1;d<=H;d++)for(let x of sets[d]){let covered=false;for(let j=1;j<d;j++)if(sets[j].has(x%P[j])){covered=true;break};if(covered)sets[d].delete(x);else{hist[d]++;deep=d}}let num=0;for(let d=1;d<=deep;d++)num+=hist[d]*P[deep-d];return {num,den:P[deep]}}
for(let r=0;r<=2;r++){bank(base,{L:r,h:r,r,b:-1,B:-1,prev:r?"O":null});mass(base)}
if(mass(base).num!==56819564)throw Error("base");
const rows=[[1,2,7,22,381934,67965209],[2,2,5,22,576486,67954688],[4,2,5,20,443498,67578167],[5,2,7,20,583640,67578167],[6,2,5,20,733506,67578167],[2,4,9,20,132892,68053960],[7,2,7,20,899332,66783412],[3,4,3,20,193548,67962626],[4,4,1,20,359954,67578887],[5,4,11,20,495926,67578167],[8,2,5,20,1030460,66783412],[6,4,25,20,624538,67578167]];
for(let [m,v,q,D,bad,want] of rows){let L=m+v+2,B=U[m+1]*q-1,b=B,r=0,h=0,sets=base.map(s=>new Set(s));
 while(h<L){let odd=b%2!==0;b=odd?(3*b+1)/2:b/2;h++;if(odd)r++;if(h<=2)continue;
 if(U[h]>P[r])throw Error("direct");if(!odd&&b%3!==2)continue;
 if(bank(sets,{L,h,r,b,B,prev:odd?"O":"E"}))throw Error("universal");mass(sets);
 }
 let s=mass(sets);if(s.num!==want||s.den!==387420489)throw Error("row mismatch")
}
```
In this replay exact slope comparisons use BigInt. L≤12, all residues retained have depth≤18, and carries stay in the safe integer range: at these finite forward roots b<3^r*2^(L−h)+3^r, and reverse constants divided by the terminal denominator are bounded by H*2^H, giving total intermediate magnitudes below 2^53. The recurrence makes no floating-point slope decisions.

## Archive lenses
- [S460 Zeckendorf odd fan/even bridge factorization](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59425-L59436): a forced coarse shell with a smaller local choice fiber parallels the fixed dyadic prefix and ternary residue refinement.
- [S31c Vitali resonance residual](https://github.com/eliottcassidy2000/math/commit/aa36d6091828f68aaafdf6819578064628d9ad70): use the antichain of actual cylinders, not a sum of overlapping root success rates.
- [S314 Hamming-rigidity bitmask witness](https://github.com/eliottcassidy2000/math/commit/2a6f23123a93b0c3d12bda4cd7220d333e4ae80b): precompute named finite witness availability; the tail remains a separately priced condition, not a general proof.

Next: split the next unresolved dyadic parity bit within these rails before advancing the forward root. A full proof must dispatch every positive remaining seed.
