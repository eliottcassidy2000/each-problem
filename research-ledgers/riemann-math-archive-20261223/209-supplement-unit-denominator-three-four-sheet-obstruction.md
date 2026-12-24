# Supplement to transfer 209 — unit-denominator obstruction and exact three-sheet exception

This is an additional result, not another chronological archive traversal. Source: [three-exception classification](https://github.com/eliottcassidy2000/each-problem/commit/d914290040d108d80cdf56969b23a4744bb56bec), extending [THM-769 at the pinned S4 source](https://github.com/eliottcassidy2000/math/blob/ccc3eba11aa4aaa158f9dce26881df1fb7a1ed27/01-canon/theorems/THM-769-binding-scale-residue-packet-and-sheet-capacity.md). Keep its primitive tight 12-speed hypothesis M=1/13 and lower-dimensional Lonely Runner input for the original conductor classification. The unit-denominator lemmas below themselves do not need that input.

## 1. The quotient core is primitive

If A=sU union W in any of the three surviving scales s=2,3,4 and |U|=9, let g=gcd(U). If g>1, use s'=s*g and core U/g instead. None of the original exceptional speeds becomes a multiple of s'. The previous capacity classification applies at any such common factor (its proof does not require this new scale to be an actual binding denominator). It again forces s' in {2,3,4}. For s=3 or 4 this is impossible. For s=2 only s'=4 remains, but the three exceptions were odd and would have conductors (4,4,4), not (2,4,4). Hence gcd(U)=1.

## 2. Four sheets: every unit denominator supplies an exceptional-free lift

Write A=4U union {2u,x,y}, with u,x,y odd. Consider any integer d>=2. Assume all four lifts of EVERY unit a/d are weakly blocked by the exceptions, at threshold 1/13 inclusive. The half-runner is necessary at every unit, since the two odd runners each block at most one lift. Therefore ||u a/d||<=2/13 for every unit a mod d.

Reduction of units from modulus d to any divisor k of d is surjective (lift at each prime power and use CRT). For k=d/gcd(u,d), multiplication by u/gcd(u,d) just permutes the units of k. Every k>1 has a unit at distance at least 1/6 from the integers when divided by k: choose 1 if k=2, (k-1)/2 if k odd, k/2-1 if 4|k, and k/2-2 if k=2 mod4 with k>=6. The displayed choices are units by gcd with 2 or 4; their distances have the stated lower bound. Since 1/6>2/13 we obtain d|u, so d is odd. Both odd runners are now also necessary at every unit (the half-runner covers only two lifts); their respective eligibility implies ||x a/d||,||y a/d||<=4/13. Every nontrivial odd reduced denominator has a unit at distance >=1/3>4/13, so d divides both x,y.

At a=1, all three nearest integers u/d,x/d,y/d are odd. The half-runner kills precisely odd j; the two odd runners kill odd j as well, because j=-w^{-1}N_w mod4. Thus even j survive, a contradiction. Consequently some unit a/d has an exceptional-free lift, with all three exceptional clearance values STRICTLY greater than 1/13.

If for every v in U the reduced denominator d/gcd(d,v) lies in 2...12, every unit a/d is also strictly core-safe (clearance >=1/12). Hence a strict witness for A exists. In particular U must collectively include a multiple of each of 7,8,9,10,11,12, which implies the entire 2...12 bank is blocked. This holds even if U contains a 13-multiple. A finite exact candidate bank, for arbitrary heights, comes from a single fixed v in U: enumerate d=k*h, h|v, k=2..12, and retain those satisfying the reduced-denominator predicate for every core speed. Scan units and four lifts for a literal strict witness. This is a sufficient bank, not a necessary-and-sufficient test for tightness.

## 3. Three sheets: the exact exception is a 6-clock

Write A=3U union {x,y,z} where 3 divides none of x,y,z. Suppose the exceptions weakly cover all three lifts at every unit a/d. Each owner must be eligible at every unit, since each covers at most one lift. Thus for each w, ||w a/d||<=3/13 for every unit a.

The preceding explicit unit choices show that the only eligible reduced denominators k are 1 and 6. Indeed for k=6 the largest unit clearance is 1/6; for k odd>=3 it is >=1/3; k=2 has 1/2; multiples of 4 have >=1/4; and k=2 mod4 with k>=10 has >=3/10. All the latter exceed 3/13.

If 3 does not divide d, k=6 cannot occur and d divides every w. At a=1 their sheet labels all equal -d^{-1} mod3, contradiction. If 3 divides d none of the w is divisible by d, so all k must be 6. This is equivalent to d=6h, 3 not dividing h, and w=h m_w with gcd(m_w,6)=1 for each w. Necessarily the three labels at a=1 must be distinct. Conversely these conditions suffice to cover all unit lifts: any unit a mod d is a=epsilon+6q with epsilon=+1 or -1. The nearest integer to a m_w/6 is epsilon*N_w(1)+q*m_w, so its label is epsilon*j_w(1)-q*h^{-1} mod3. The same affine permutation acts on all three labels. Thus:

    all unit-grid lifts covered
      iff d=6h, 3∤h, gcd(w,d)=h for each w,
          AND the three labels at a=1 are distinct.

Example d=6, W={1,7,13} really covers all unit lifts (a=1,5). The 6-clock is therefore not an artifact of the bound.

In the three-sheet branch, any d satisfying the core predicate of §2 supplies a strict witness UNLESS it passes this exact exceptional 6-clock test. In particular U must contain multiples of 7,8,9,10,11. It must also contain a multiple of 6: otherwise both d=6 and d=12 are entirely core-safe, but their exceptional gcd conditions require respectively gcd(w,6)=1 and gcd(w,12)=2 for every owner, impossible simultaneously. If d=12 is entirely core-safe, every exception has valuation v_2(w)=1 and must pass the distinct-label test; otherwise U must contain a multiple of 12. These deductions remain valid with a quotient 13-multiple. They do not close either branch.

## 4. Integer replay

JavaScript enumerates residue triples, treating the x,y pair or the x,y,z triple as unordered; residue 0 is naturally excluded by the parity or 3-coprimality guard. For four sheets, u modulo 2d and odd w modulo 4d suffice. For three sheets, w modulo 3d suffice. Repeated residue representatives are allowed, since distinct physical speeds can coincide modulo a clock. Results: 1,366,937 four-sheet records d=2..40 with ZERO all-unit covers; 307,516 three-sheet records d=2..30, 32 covers all exactly matching the stated 6-clock criterion.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a, mod=(a,m)=>(a%m+m)%m;
function mask(s,d,w,a) {
 let b=0; for(let j=0;j<s;j++) {
  let q=mod(w*(a+d*j),s*d);
  if(13*Math.min(q,s*d-q)<=s*d)b|=1<<j;
 } return b;
}
let checks4=0,pass4=0;
for(let d=2;d<=40;d++){
 const units=Array.from({length:d-1},(_,i)=>i+1).filter(a=>gcd(a,d)===1);
 const us=Array.from({length:d},(_,i)=>2*i+1),ws=Array.from({length:2*d},(_,i)=>2*i+1);
 const um=us.map(u=>units.map(a=>mask(4,d,2*u,a))),wm=ws.map(w=>units.map(a=>mask(4,d,w,a)));
 for(let i=0;i<us.length;i++)for(let j=0;j<ws.length;j++)for(let k=j;k<ws.length;k++){
  if(units.every((a,l)=>(um[i][l]|wm[j][l]|wm[k][l])===15))pass4++;
  checks4++;
 }
}
if(checks4!==1366937||pass4!==0)throw Error('four-sheet replay');
let checks3=0,pass3=0;
for(let d=2;d<=30;d++){
 const units=Array.from({length:d-1},(_,i)=>i+1).filter(a=>gcd(a,d)===1);
 const ws=Array.from({length:3*d},(_,i)=>i).filter(w=>w%3);
 const masks=ws.map(w=>units.map(a=>mask(3,d,w,a)));
 for(let i=0;i<ws.length;i++)for(let j=i;j<ws.length;j++)for(let k=j;k<ws.length;k++){
  const W=[ws[i],ws[j],ws[k]];
  const actual=units.every((a,l)=>(masks[i][l]|masks[j][l]|masks[k][l])===7);
  const expected=d%6===0&&d%9!==0&&W.every(w=>gcd(w,d)===d/6)
     && (mask(3,d,W[0],1)|mask(3,d,W[1],1)|mask(3,d,W[2],1))===7;
  if(actual!==expected)throw Error(JSON.stringify({d,W}));
  checks3++;pass3+=actual;
 }
}
if(checks3!==307516||pass3!==32)throw Error('three-sheet replay');
```

## Connections for subsequent work

- [Totient-weighted Farey prefix](https://github.com/eliottcassidy2000/math/commit/abe75417c85f503fb5bbcb0ddc6f5031d86e5c74): can a sparse weighted unit bank preserve the universal eligibility obstruction? Unit surjectivity is actual; a generic resonance-count classification does not follow.
- [Ramified product 3×5](https://github.com/eliottcassidy2000/math/commit/eca69d305859831803f2d4f2dcb5e28674658281): the three-sheet escape requires the joint 2×3 clock, not merely independent component capacity.
- [Affine gap-word quotient](https://github.com/eliottcassidy2000/math/commit/874c6213bfb18f1f536b83a63ec1ad17e4227891): here the affine action on all three labels is explicit; can that preserve the remaining real live intervals?
- [Opus's off-contact witness](https://github.com/eliottcassidy2000/each-problem/commit/0dae0aff215b2cb900e359f611f22d152f000db8) shows the complementary limitation: a surviving contact bank need not cover the real interval. The remaining two-sheet three-owner case and full continuous-cover constraints stay open.
