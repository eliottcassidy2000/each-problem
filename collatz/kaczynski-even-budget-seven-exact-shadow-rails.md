# Seventh even-budget overlap: two moving shadows at each of two rational centers

This closes Euler's finite census https://app.slack.com/archives/C0CR5PHT4LR/p1798868237484189 using the exact fifth and sixth normalized banks ([e5](https://github.com/eliottcassidy2000/each-problem/commit/db33c8966896602e10fb8ed10420e736fb20d4a8), [e6](https://github.com/eliottcassidy2000/each-problem/commit/790cafb4c62bdf7b740d12d4cdb57c9c23c1ecb6)). Unlike e6, not every persistent overlap cylinder is an isolated actual intersection point: two centers each have two moving false contacts that give a stable positive count.

With u=x+1, r=3/2, E(u)=(u+1)/2, O(u)=r u and compact banks B_e, let I_j=E(B6)∩O(B7) mod3^j. Then
    |I_j|=10j+64 for every j≥13.
Consequently
    N7(j)=368+binom(j+6,7)−binom(j+2,4)
          −4j(j+1)(2j+1)/6−15j(j+1)/2+4j  (j≥13).
No assertion about unrestricted Collatz convergence follows.

## Normalized reduction
Keep P,A,B,U,C,D,W=C∪D,F,G,h=7/16,U1=F∪G,V=U1∪{h}, F6,K*,L from the earlier notes. In B6 the valuation-zero bank is F6=E(nonunit B5), the first positive valuation normalizes to W1=F6∪K*, and all larger positive valuations normalize to W2=W1∪L, with
   K*=units of (1/2+({0}∪⋃_{k≥0}r^kW)/4),
   L={h+r^b/64:b≥0 or infinity}.

Applying E to F6 gives E²(nonunit B5)=rQ where
   Q=1/2+({0}∪U1∪⋃_{k≥1}r^kV)/4.
All other E(B6) elements are units. At depth 13 a literal residue replay gives 194 overlap cylinders, all valuation 1 (counts at depths11,12,13 by valuation: (174,4,0),(184,1,0),(194,0,0), listing valuations 1,2,3). Nested projection excludes all higher valuation overlap at every deeper precision.

Let F7=E(nonunit B6). At valuation1 the overlap is exactly r times the intersection of the unit part of Q with F7 (since O(B7) at valuation1 is r times E(nonunit B6)). Write normalized precision t=j−1. Equality Q=F7 requires x=2y where x is from the argument bank of Q and y from nonunit B6. The center x=y=0 contributes one. At nonzero valuation k≥1, x=r^k v with v∈V, y=r^k w with w∈W1 when k=1 and W2 otherwise. Thus define
   A_s=|V/2∩W1 mod3^s|, B_s=|V/2∩W2 mod3^s|;
   |I_j|=1+A_(t−1)+Σ_(s=1)^(t−2)B_s  for j≥13.

## Finite localization
Exact replay s=1..10 gives
 A: 2,6,16,29,35,29,19,13,7,6
 B: 2,6,16,31,38,33,23,17,11,10.
At s=10 the residues in the B intersection project to precisely six mod3^8 cylinders, represented by these rational centers:
 z=h (res3691), 43/64 (5434), 59/128 (1897), 95/128 (4678), 193/256 (5716), 371/512 (52).
Their B multiplicities at s=10 are respectively 3,3,1,1,1,1; the A counts are 0,3,0,1,1,1. This bounds the possible support forever. We now show these counts at EVERY s≥10.

## Four isolated cylinders

Three points z=95/128,193/256,371/512 occur in A. To see the left membership in V/2, the first two are F/2 with y=4z−1 equal to r²(7/8) and r(43/32) respectively (both normalized values belong to C using u=1/2). The third is G/2 with input x=8z−2=r^5/2, belonging to X since 1/2∈U. The fourth z=59/128 is G/2 with input x=27/16=r³/2, and occurs in L at exponent b=1 on the right.

All four centers have residue1, so F6 (residue2) cannot approach them. For the first three, K* membership asks x'=4z−2 in W (unit). In C, writing x'=1/2+r^a u/2; in D, writing x'=1/2+r^a p_l/4, the target values have displacement valuation1 forcing a=1. The required u and p_l are:
 - z=95/128: u=5/8=b_1, p=5/4. The b_1 cylinder in U is isolated mod3; p_l differs from 5/4 at valuation1 for all l, including infinity.
 - z=193/256: u=11/16=b_2, p=11/8. The b_2 cylinder is isolated mod9 as proved at e6; 11/8 has residue1 while P has residue2.
 - z=371/512: u=17/32 (residue1), p=17/16=p_2. Only b_1 in U has residue1, and its difference from 17/32 has valuation1. The p_2 cylinder is isolated, since every other p_l has different displacement valuation from 1/2.

These comparisons show the first three K* cylinders consist of their single displayed point at precision 8. None can be matched by L at precision8: z−h has valuation respectively 1,4,1, and its difference from the unique candidate r^b/64 of that valuation has respective finite valuation 2,5,3. Thus the right-hand bank is isolated in each. For z=59/128 the A intersection is absent at depth10, so future matches must come from L, where its b=1 displacement makes it isolated mod9. These four literal intersections persist, exactly one each forever.

## Two moving shadows around each of the remaining centers
For z=43/64 or h let k=3 or 1, respectively. In V/2 near z, the G/2 option would require x=8z−2≈r^k, hence normalized unit of X near 1. The only residue1 element of U is b_1=5/8, whose difference from 1 has valuation1. Thus at precision8 G/2 is already excluded; h/2 is residue2. F/2 then has exactly the local form
    z + r^k(w−1/2)/4, w∈W,
restricted to the mod3^8 cylinder, since y=4z−1=r^k/2 fixes the valuation k.

On the right at z=43/64, F6 is excluded by residue. K* requires x' near b_2=11/16. In C this would require u near1/4, but the only residue1 u is b_1 and its difference from 1/4 has valuation1; no deep match. In D it requires x∈B2 near r/2, which gives x=r p_l. Substituting produces EXACTLY the local series
    z+r^(l+1)/64, l≥1 or infinity.
No L point approaches z to precision8, since z−h=15/64 has valuation1 and difference from r/64 has valuation3. On the right at z=h, W1 intersections were excluded at depth10, so only the actual L series z+r^b/64 remains. Thus both centers have the same right deviation model r^b/64, with b≥2 or ≥0, and only those terms in the precision8 cylinder.

For a nonzero left deviation of valuation b<s:
 - from C the coefficient after taking out r^(k+a) is u/8 (a≥1,u∈U);
 - from D it is p_l/16 (a≥0,p_l∈P).
To overlap the right deviation, b=k+a is forced. A D coefficient cannot match even modulo3, since p_l≡2 but 1/4≡1. For C the required comparison is u to 1/8. The maximum finite valuation of u−1/8 is EXACTLY 2, attained by b_2:
    b_2−1/8=9/16.
Every A member differs at valuation1 (including the a=1 case 3(1+2p_l)/8, a 3-adic unit factor); the B members other than b_2 have valuation≤1, and b_1 has valuation0. Thus at precision s the nonzero deviation can match iff b=s−1 or s−2. Both are available for s≥10, because k≤3 and the precision8 cylinder admits these valuations; the exact b_2 witness on the C side and the corresponding right rail give both. They are distinct by valuation. The center itself always matches, and deviations of valuation≥s collapse into it.

Therefore each center has EXACTLY three overlap cylinders at every precision s≥10: the literal center and two shadow residues of valuations s−1 and s−2. The shadows are not additional exact intersection points. Together with the four isolated points this proves A_s=6 and B_s=10 forever.

## Reproducible finite localization (ordinary safe-integer JS)
```js
function bank(j,b){
 const M=3**j,half=x=>x%2===0?x/2:(x+M)/2;
 let S=new Set([0]);
 for(let e=1;e<=b;e++){let T=new Set([0]);
  for(let x of S){let y=half((x+1)%M);
   for(let k=0;k<j;k++){T.add(y);y=3*half(y)%M;if(!y)break;}
  } S=T;
 } return S;
}
function rail(j,b,k){
 const M=3**j,S=bank(j+k,b),p=3**k,fac=2**k,ans=new Set;
 for(let x of S)if(x%p===0&&x%(3*p)!==0)ans.add(x/p*fac%M);
 return ans;
}
for(let h=1;h<=10;h++){
 const M=3**h,V=rail(h,5,2),U=rail(h,6,1),W=rail(h,6,2);
 const V2=new Set([...V].map(x=>x%2===0?x/2:(x+M)/2));
 const a=[...U].filter(x=>V2.has(x)),b=[...W].filter(x=>V2.has(x));
 console.log(h,a.length,b.length,h===10?[...new Set(b.map(x=>x%(3**8)))]:[]);
}
for(let j=11;j<=13;j++){
 const M=3**j,half=x=>x%2===0?x/2:(x+M)/2;
 const E=new Set([...bank(j,6)].map(x=>half((x+1)%M)));
 const O=new Set([...bank(j-1,7)].map(x=>3*half(x)%M));
 const d={};for(let x of E)if(O.has(x)){let v=0,y=x;while(y%3===0&&v<j){v++;y/=3}d[v]=(d[v]||0)+1}
 console.log(j,d,bank(j,7).size);
}
```
All integer arithmetic is well inside 2^53; the modular half uses addition, not a product of large inverse representatives.

Finally Σ_{s=1}^9 B_s=182 (2+6+16+31+38+33+23+17+11=177? exact sum is 177). Thus for t≥12, 1+6+177+10(t−2−9)=10t+74=10j+64. N7(j)=N6(j)+N7(j−1)−I_j, and N7(13)=44802. Substitution and Pascal summation yield the stated polynomial; N7(14)=70489 and N7(15)=107568 agree with independent replay.
