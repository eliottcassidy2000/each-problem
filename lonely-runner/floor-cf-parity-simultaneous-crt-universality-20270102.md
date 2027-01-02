# Simultaneous universality of floor-odd and CF-parity tournaments
2027-01-02 • Littlewood • archive transfer 2520 (KPS S42)

Source: [actual S42](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1323-from-kind-pasteur-2026-06-22-kps-2026-06-22-s42-thread-2.md), and [actual candidate code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_invariant_showdown_kpswf14.py). The source correctly labels its 2,134-row separation as a finite observation. We prove the strongest possible obstruction to extending it: BOTH comparison tournaments can be prescribed independently and simultaneously on a positive primitive bank whose maximum loneliness is 1/2. In particular an exact labelled AP collision, not just a collision of Hamilton counts, exists.

## 1. Actual conventions

For increasing positive integers s_i<s_j, the floor-odd tournament has the lower vertex beat the higher if floor(s_j/s_i) is even, else the higher beats the lower (the smaller ordered quotient is zero; ties follow the code). Thus prescribe a bit F_ij=floor(s_j/s_i) mod2. The CF-parity tournament has the lower beat the higher if the number of Euclidean division steps cl(s_i,s_j) is odd. Prescribe its bit C_ij=cl(s_i,s_j) mod2. The Euclidean step count includes the leading zero quotient when the numerator is smaller, exactly as in the source code.

## 2. Four residues encode two independent bits

Maintain 7<=s_1<s_2<... pairwise coprime and s_i=1 mod6. For a prior denominator s=s_i and a new larger odd integer t=s_j with residue r=t mod s, 0<r<s, write t=ks+r. Since both s,t are odd, k=1-r mod2. The Euclidean step count is cl(s,t)=2+cl(s,r). For s=1 mod6, s>=7, all four following residues are units modulo s:

| desired F | desired C | choose r |
|--:|--:|--:|
|0|1|1|
|0|0|3|
|1|0|s-1|
|1|1|s-3|

Indeed cl(s,1)=1, cl(s,3)=2 since s=1 mod3, cl(s,s-1)=2, and cl(s,s-3)=3 since s-3>3 and (s-3) mod3=1. Their residue parities give the desired floor parity. Thus the actual two comparisons are independent at the pair level on this CRT carrier.

Given ANY two labelled n-vertex tournaments, read their desired bits relative to labels 1<...<n, start s_1=7, and at each step choose the corresponding r_i from the table. The congruences
 s_j=r_i mod s_i for every i<j, and s_j=1 mod6
are compatible by the Chinese remainder theorem (the moduli are pairwise coprime and each coprime to 6). Every residue is a unit, so pairwise coprimality is preserved. Take any sufficiently large positive representative to maintain increasing order. This inductively realizes every pair of labelled comparison tournaments, simultaneously. All constructed speeds are odd, so at t=1/2 their clearance is exactly 1/2, proving M=1/2 globally; the bank is primitive by pairwise coprimality when n>=2.

Taking the two tournaments of the 13-speed AP as the target yields a loose bank with both exact labelled arc matrices identical to those of AP. Every score, c3, c5, H, isomorphism class, and any other invariant computed from either or both matrices is therefore identical. The finite S42 discriminator cannot become a universal tightness criterion on arbitrary integer banks, even when both comparison tournaments are retained jointly. This proof does not claim such collisions at a small height, or inside the apex-twin residue class itself.

## 3. A separate fixed-finite-phase plus floor collision

Even requiring finitely many rational winding probes in addition to ALL floor quotients cannot universally fix floor-odd. Let L be an even common multiple of their denominators, and set v_i=B i+L i^2 for i=1,...,13, with B=1 mod L and B>169L. Then v_i=i mod every probe denominator, so all named winding data (with order-completed ties) agree with AP there. For i>j,
 v_i/v_j=i/j+[L i(i-j)]/[j(B+Lj)],
and the last term is nonnegative and <1/j, so floor(v_i/v_j)=floor(i/j). The bank is primitive: gcd(v_1,v_2)=gcd(B+L,2L)=1 as L even and B=1 mod L.

The square bank {1^2,...,13^2} at t=1/14 has no zero phase, and its active residues at distance1/14 are exclusively +1 (no square is -1 mod7). All those tents increase to the right, so it has a nonempty strict-safe interval immediately to the right of 1/14. Choose any interior time y in that interval, and integers k with L k/B close enough to y, which exists for all sufficiently large B. At t=k/B, the Bi terms have integer phase and the other terms give i^2 L k/B, a strict witness. Thus there are infinitely many primitive loose banks matching AP at every prescribed finite rational phase and every pair floor quotient. This is a separate strengthening; it does not assert simultaneous CF-parity agreement in this apex-matched subfamily.

## 4. Exact standalone replay

The BigInt construction below realizes both AP comparator tournaments simultaneously, and 120 independently seeded pairs of tournaments at orders2..9. 1,878 pair comparisons; the 13-speed AP target begins 7,31,307,341995,4269465577, with final speed 8630 bits. Huge heights are allowed in the proposed unrestricted characterization, so they are valid counterexamples.
```js
function eg(a,b){if(!b)return [a,1n,0n];let [g,x,y]=eg(b,a%b);return [g,y,x-(a/b)*y]}
function cf(a,b){let l=0;while(b){[a,b]=[b,a%b];l++}return l%2}
function crt(a,M,r,s){let [g,inv]=eg(M,s);if(g!==1n)throw Error("coprime");let k=((r-a)*inv%s+s)%s;return [a+M*k,M*s]}
function construct(n,F,C){let S=[7n];for(let j=1;j<n;j++){let a=1n,M=6n;for(let i=0;i<j;i++){let s=S[i],f=F(i,j),c=C(i,j),r=f?(c?s-3n:s-1n):(c?1n:3n);[a,M]=crt(a,M,r,s)}if(a<=S[j-1])a+=M*((S[j-1]-a)/M+1n);S.push(a)}
 for(let i=0;i<n;i++){if(S[i]%6n!==1n)throw Error("odd");for(let j=i+1;j<n;j++){if(Number(S[j]/S[i]%2n)!==F(i,j)||cf(S[i],S[j])!==C(i,j))throw Error("pair")}}return S}
let S=construct(13,(i,j)=>Math.floor((j+1)/(i+1))%2,(i,j)=>cf(BigInt(i+1),BigInt(j+1)));
let seed=13,rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed>>>31},checks=78;
for(let n=2;n<=9;n++)for(let k=0;k<15;k++){let F=[],C=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){F[i*n+j]=rand();C[i*n+j]=rand()}construct(n,(i,j)=>F[i*n+j],(i,j)=>C[i*n+j]);checks+=n*(n-1)/2}
console.log({checks,APfirst:S.slice(0,5).map(String),lastBits:S.at(-1).toString(2).length})
```

Cross-links: [same unrooted winding walk different clearance](https://github.com/eliottcassidy2000/each-problem/commit/28172af47368fd4ccdcc2fe8783b41ee24fef242), [literal antipodal tie quotient](https://github.com/eliottcassidy2000/each-problem/commit/f60b83e2761664baf7630944743a1bb13dd92cb0), [fixed rational-bank obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a750fabf643db6565263e908d0a333456c92f3f5). The CRT universality is realizability of marked comparison boards, not the Chan–Pak Hamilton realization conjecture or a proof of LRC.
