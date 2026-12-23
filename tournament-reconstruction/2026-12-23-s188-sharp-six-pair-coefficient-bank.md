# S188 — six-pair reconstruction with a sharp 108-query coefficient bank

2026-12-23 | Littlewood archive pass 53 | all-order ambient argument, exact finite checks

Source: [S188 known-six-pair reconstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session188_structural_bridges_20261104/six_pair_reconstruction/PROOF.md), [S188 endpoint parity transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session188_structural_bridges_20261104/parity_profile_transfer/PROOF.md), [complete six-quotient endpoint census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session188_structural_bridges_20261104/prime_six_reconnaissance/PROOF.md). The archive proves all 2^21 known-partition states reconstruct in a fixed ambient, with 194 adaptive or380 fixed queries. We improve the **fixed physical query bank to 114** given the known ambient (120 if pair directions are read by their direct sign differences instead). The coarse 108-query bank is optimal within the stated direct shared-cubic finite-difference strategy that linearly recovers the complete h vector; this is not an unrestricted query lower bound.

## 1. Inherited complete contrast identity

Six named pair modules B_i, quotient Q on labels0..5. Let f_Q(a,c) be the full Hamilton response to two ports x→y with attachment bits uniform inside each pair. Other pair directions invisible. Write A_ij=[i→j], d_i=outdegree_Q(i) mod2. The archived theorem gives

    [a_i a_j c_j](f_Q−f_Qop) = 4 h_ij (mod8),
    h_ij=d_i+A_ij mod2 for i≠j.                            (1)

The physical opposite coarse query is J(a,c)=(1−c,1−a). Its full augmented profile agrees with the appropriate opposite-quotient profile by reversing all Hamilton word slots and relabelling the ports. The order-14 even-core ambient transfer multiplies differences by a common odd H(K[TT2]) modulo8 and therefore leaves the 4h bits unchanged when both port attachments to exterior copy the recorded root. Thus direct eight-corner finite differences, using each corner and its J reflection on the actual unknown tournament, extract any specified h_ij even in a fixed ambient. This is not an assumption that its entire response is cubic.

## 2. Fourteen h entries suffice and have the cheapest direct corner set

Choose the five labels0..4, and read

    all h_ij for 0≤i<j≤4 (10 entries),
    h_j0 for j=1,2,3,4 (4 additional entries).

The doubled star determines all d_j+d_0 because h_0j+h_j0=1+d_0+d_j. For every unordered pair within those five labels at least one direction is read, so its orientation is fixed after choosing trial d_0. With all internal arcs determined, the missing sixth-label arc from each old row is fixed by its own degree parity:

    A_i5 = d_i + sum_(j<5,j≠i) A_ij mod2.

Thus the 14 known bits recover the full six-name quotient up to whole converse. The two d_0 trials give precisely this pair, not another arbitrary solution. The two candidates have opposite orientations of every edge. The finite check exhausts all 32,768 labeled quotients; the picked bits have 16,384 fibers, each exactly one converse pair.

**Count corners literally.** For each selected h_ij, the ordinary finite-difference corners have c∈{0,e_j} and a∈{0,e_i,e_j,e_i+e_j}; include every core-reflected corner too. Across the entire chosen bank:

* c=0 gives 1+5+10=16 queries.
* Nonzero c=e_j, j=0…4, gives 2 base a values and two further a values per directed entry in that column: 2·5+2·14=38.
* Ordinary corners total54; their reflections are disjoint (reflected a-weight ≥5, ordinary ≤2). Total108 full physical queries.

**Optimality for this recovery strategy.** Let s be the number of chosen directed h coefficients, v the number of incident labels, u the number of unordered pairs used and k the number of distinct second indices (columns). Any full-rank linear decoder up to converse requires s≥14.

For any chosen set, the rank of the linear part is ≤u+v−1. One read per unordered pair supplies at most u equations; the remaining opposite-direction read differences are degree-parity differences d_i+d_j, spanning at most v−1. Hence u+v≥15 for rank14. Also k≥5: if all queried columns lie in a set of four labels C, the nontrivial change flipping every arc incident to either omitted label sends d_i by0 inside C and1 outside C, and changes A_ij by that same bit for every j∈C. Consequently every selected h unchanged. That change and global converse are independent binary kernel vectors, forcing rank≤13. Fewer columns fit into such a four-label set, so likewise cannot achieve full rank.

The ordinary corner count for any chosen directed entries is precisely 1+v+u+2k+2s (one empty, one singleton per incident label, one two-element a per unordered pair at c=0; then for each column c=e_j, two base masks plus two masks per incoming queried row). Therefore ≥1+15+10+28=54, and reflections disjoint. Our 108-query construction attains this exact minimum. This lower bound covers this direct coefficient-extraction strategy, not arbitrary combinations of values or nonlinear decoding.

## 3. Resolve the whole-converse ambiguity without a further query

It is possible for all 14 measured h values to vanish: the exact zero fiber is quotient edge codes14304 and18463 in increasing pair code, so one must not assume the restricted h set detects its own sign.

Instead use the inherited complete six-name endpoint theorem: p_i=S_i+E_i mod2 is nonzero for every quotient, and its support is even since sum_i(S_i+E_i)=2H(Q). At least one of its ≥2 nonzero indices belongs to 0..4. The physical singleton query (a,c)=(e_i,0) is ALREADY present in the 108 bank; the quotient-vs-converse actual contrast is 2 mod4 through every fixed ambient, by the full-profile lift in S188. For known fixed context, calculate the two candidate counts and choose the observed one. This proves the coarse bank separates the quotient, without relying on a nonzero chosen h. In the actual zero fiber, endpoint parity mask=3 (labels0,1), and query(e_0,0) gives41427 versus225 with no outer context, or5629563 versus221409 in the strong cyclic two-vertex outer wrap. Both differences are 2 mod4.

## 4. Six fixed nonuniform probes, not an adaptive exterior bank

Now the quotient is known. For a pair B_i={p,q}, choose a=c={q} (q has both attachment bits1 and p both0). Every other core name receives both ports (all its bits0), not the copied outgoing/incoming pair-root chart required by the earlier localized decoder. Both ports still copy the overall core root to the fixed exterior.

The opposite-twin difference at this arbitrary fixed exterior chart has strict sign by the [S186 contact theorem](https://github.com/eliottcassidy2000/each-problem/commit/41a323504d48876b7999ba4bc9c76281d84638cd): with p→q and these bits, the contracted contact formula gives A_x+A_y+P_xy+P_yx>0. The exterior need not imitate the targeted pair root. All other pair orientations are invisible in this query, because both port bits uniform across each other pair and all old cross incidences uniform, so swapping those two physical names is a graph isomorphism of the extended tournament. Thus the quotient Q and fixed known ambient determine exactly two possible H values, independent of all other pair directions. One actual count selects the orientation.

These six masks are **fixed before learning Q**, so the entire exact decoder uses 108+6=114 fixed queries. It does not need the former 192 copied-incidence possibilities or the former adaptive choice of actual pair exterior. If only sign comparisons are desired for pair decoding, take also a=c={p} for each pair. The strict difference reads the orientation even without computing the exterior Hamilton counts. This is 108+12=120 fixed queries (the quotient evaluation still assumes fixed known ambient, as above). A separate full response injectivity theorem for unknown changing exteriors is not claimed.

The assertion for all 2^21 states is deductive: exact coarse equivalence and six contact signs. No complete 2^21 response enumeration is claimed.

## 5. Exact replay

The following JS verifies the 14-bit quotient fibers across all 32,768 labeled quotients, exact corner counts, every one of the 32,768 endpoint supports, and the zero-fiber remedy. It then evaluates 48 complete physical twin-probe comparisons on two actual quotients with and without a strong cyclic outer wrap. In each, reversing every other internal pair arc changes none of the targeted query values. Actual integer counts retain all cubic/quartic terms. All subset-DP values fit exact Number for n≤16. The all-order ambient statements come from the cited full-profile and contact identities, not extrapolation from these controls.

```js
function check(x){if(!x)throw Error("failed")}
let E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);
let read=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)read.push([i,j]);
for(let j=1;j<5;j++)read.push([j,0]);
let L=new Set();for(let [i,j]of read)for(let a of [0,1<<i,1<<j,(1<<i)|(1<<j)])for(let c of [0,1<<j])L.add(a+","+c);
let bank=new Set(L);for(let k of L){let [a,c]=k.split(",").map(Number);bank.add((63^c)+","+(63^a))}
check(L.size===54&&bank.size===108);
function dp(A){
 let n=A.length,N=1<<n,D=new Float64Array(N*n);
 for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;
 for(let m=1;m<N;m++)for(let r=m;r;){let b=r&-r,i=31-Math.clz32(b),x=D[m*n+i];r^=b;if(x)for(let z=A[i]&~m;z;){let bb=z&-z;D[(m|bb)*n+31-Math.clz32(bb)]+=x;z^=bb}}
 return D.slice((N-1)*n);
}
const H=A=>dp(A).reduce((s,x)=>s+x,0);
function quotient(mask){
 let A=Array(6).fill(0);for(let [k,[i,j]]of E.entries()){let [u,v]=mask>>k&1?[i,j]:[j,i];A[u]|=1<<v}return A
}
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
let groups=new Map(),parity=[];
for(let mask=0;mask<32768;mask++){
 let A=quotient(mask),d=A.map(x=>pop(x)&1),h=read.reduce((m,[i,j],k)=>m|((d[i]^(A[i]>>j&1))<<k),0);
 if(!groups.has(h))groups.set(h,[]);groups.get(h).push(mask);
 let e=dp(A),s=dp(quotient(mask^32767)),p=e.reduce((m,x,i)=>m|(((x+s[i])&1)<<i),0);
 check(p!==0&&pop(p)%2===0&&(p&31)!==0);parity.push(p);
}
check(groups.size===16384&&[...groups.values()].every(a=>a.length===2&&(a[0]^a[1])===32767));
check(groups.get(0).join()==="14304,18463"&&parity[14304]===3&&parity[18463]===3);
function core(mask,bits,amb){
 let n=12+(amb?2:0),A=Array(n).fill(0);
 for(let i=0;i<6;i++){let u=2*i,v=u+1;if(bits>>i&1)A[v]|=1<<u;else A[u]|=1<<v}
 for(let [k,[i,j]]of E.entries()){let [s,t]=mask>>k&1?[i,j]:[j,i];
  for(let u of [2*s,2*s+1])for(let v of [2*t,2*t+1])A[u]|=1<<v}
 if(amb){for(let u=0;u<12;u++){A[u]|=1<<12;A[13]|=1<<u}A[12]|=1<<13}
 return A
}
function ext(A,a,c,coarse){
 let n=A.length,B=A.concat([1<<(n+1),0]);
 for(let i=0;i<n;i++)for(let p=0;p<2;p++){
  let bit=i<12?(p?c:a)>>(coarse?i>>1:i)&1:i===13;
  if(bit)B[i]|=1<<(n+p);else B[n+p]|=1<<i
 }return B
}
let controls=[];
for(let amb of [false,true])for(let q of [14304,12345]){
 let A=core(q,21,amb),v=[];
 for(let i=0;i<6;i++){
  let a=1<<(2*i+1),b=1<<(2*i),x=H(ext(A,a,a,false)),y=H(ext(A,b,b,false));
  check(Math.sign(x-y)===((21>>i&1)?-1:1));
  let Z=core(q,21^(63^(1<<i)),amb);
  check(H(ext(Z,a,a,false))===x);v.push(x-y)
 }controls.push(v)
}
check(JSON.stringify(controls)===JSON.stringify([[-20736,180,-156,156,-5184,156],[-2316,54036,-3036,12900,-29184,15624],[-1865376,110772,-89244,89244,-825984,89244],[-354924,3246228,-565884,1256292,-1982016,1216872]]));
for(let amb of [false,true]){
 let x=H(ext(core(14304,0,amb),1,0,true)),y=H(ext(core(18463,0,amb),1,0,true));
 check((x-y-2)%4===0);
}
console.log("S188 verified");
```

## 6. Archive and information dictionary

S187's group-query decoder avoids reading every singleton rank sequentially; here the doubled star plus missing-row parity similarly minimizes the **actual corner union**, not the formal number of scalar entries alone. S181's fixed/adaptive modular residue banks distinguish changing query prices from integer answer values. S186's contact sign removes the earlier need to imitate each unknown pair's entire exterior. Peer S216's maximum matching amplitude counts the literal ownership of unmatched endpoint factors; the 108-bank cost explicitly separates directed coefficient reads from shared unordered corner pairs. Peer S6003 integer profile lattice also suggests optimizing the receiver rather than assuming all coefficients are needed. Next: similar sparse coefficient banks at larger quotient order, where the h_ij parity law need not be the six-name row formula. No unrestricted reconstruction or original-module proof extension beyond cited hypotheses.
