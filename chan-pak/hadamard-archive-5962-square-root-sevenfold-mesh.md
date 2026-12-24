# S5962 — noncommuting binary flank improves the paired sevenfold mesh

**Theorem.** For every modulus M and every admissible residue rho (odd if M even), there are strong induced pairs of tournaments with counts H and 7H, H congruent to rho modulo M, both above and below every sufficiently large real X, with |H-X|=O_M(sqrt(X)). The witnesses use O_M(log X) vertices. After a finite modular controller is prepared, computing bracketing addresses takes O(log X) digit evaluations by bisection. This improves the [old multiplicative mesh](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_folded_coefficients_and_sevenfold_mesh_20261209/README.md) from O_M(X/log log X). A separate exact inverse lists every address in this new family giving a specified count in O(sqrt(X) log X) digit evaluations. It is not an all-target positivity theorem.

## 1. Use both singleton directions, not just two multiplicative scales
The archived induced seed pair has four-state vectors (13,30,0,43) and seven times that vector; order (Z,F_+,F_-,H). Both are strong; the larger row masks are (256,269,281,97,299,327,407,319,8), root 8, and the smaller is induced by mask 379. The [overlap transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_overlap_transfer_two_switch_20261209.md) is homogeneous linear and preserves proportionality. Append singleton blocks in order; let contact 1 mean root beats the new vertex, 0 mean new vertex beats root. Each uses the same contact in both witnesses. Z stays 13, and the updates are
- 1: (F_+,F_-,H) -> (2F_++13,-13,H);
- 0: (F_+,F_-,H) -> (2F_+,0,H+F_+-F_-).

For an arbitrary positive binary address x, use the reverse-complement of its canonical bit word as singleton script. It ends in 0. The strong core lets the root reach every appended vertex via an earlier nonroot vertex; every appended vertex reaches the root directly or via the last singleton. Induced containment persists. Let f be the inversion read of the [fixed-prefix clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_fixed_prefix_exact_gap_20261209/README.md), f(0)=0, f(2t+1)=f(t), f(2t)=f(t)+t+[t odd]. Then
```
H(x) = 43 + 30x + 13 f(x).
```
Indeed every zero at script index j starting with j=0 reads the original F_+ weighted 2^j, giving 30x in total. The accumulated binary 1 contacts give the inversion tariff f(script), including an adjacent correction from F_-=-13 exactly when the previous contact was 1. Reversal-complement preserves f. Initial zero padding of x corresponds to trailing ones in the script, which do not change H but need not preserve strongness; we always use canonical addresses. H is odd, f nonnegative even and f(t)<=t by induction (at odd t, f(t)<=t-1).

## 2. Fix the congruence in the shared address, then change the height
Let N=lcm(4,M). Choose r in 0..12 and an even g mod N to satisfy
43+30r+13 f(r)+13g = rho mod M.
This is always possible: the image of multiplication by 26 mod M has gcd(26,M), the parity condition is automatic if M is even, and if 13 divides M then 30r+43 selects any residue modulo 13. Fix r,g.

The all-order joint prefix lemma in the archived fixed-prefix clock gives a fixed width B such that behind every nonempty canonical prefix P we can append B bits to obtain z congruent 0 mod N and f(z) congruent g mod N. Set C=2^B; choose one such z_P in [CP,C(P+1)). This is a literal binary extension, not independent abstract measurements. Select T=2^k with sqrt(X)<=T<2sqrt(X), T>r, and x=T z_P+r. The split recurrence, writing c_T(r)=T-1-reverse_k(r), gives exactly
```
H(T z+r) = 43+30r+13f(r) + (30T+13c_T(r))z +13f(z)
```
on these z (even, hence the adjacent carry vanish). It yields H=rho mod M for every P. The coefficient lies in [30T,43T). This is the coupling: prime clocks constrain z,f(z) jointly, while the extra physical reversed low flank prices the real coordinate.

## 3. Square-root bracket and exact inverse
For sufficiently large X, P=1 has H<X, while P=ceil(X/(30TC))+1 has H>X. All corresponding z lie below T once X is large compared to C^2. Within this range H is strictly increasing with z: a one-or-more-unit increase adds at least 30T, whereas any drop in 13f is at most 13T. Since z_P is strictly increasing in P, use bisection of P. Adjacent P give z difference <=2C, so count difference <=86TC+13T. If a middle value equals X exactly, use both neighboring P for strict inequalities. This proves the asserted bound with effective constants and the O(log X) evaluation bound; each evaluation includes the finite suffix controller and O(log X) arithmetic bit operations. Order is O(log X) from x=O(X).

There is also an exact inverse for **this family** without residue restriction. Given X take T as above and enumerate r=0..T-1. For each r the possible z satisfy 0<=z<=X/(30T)<=T. The general split formula adds the term 13[z odd][r starts with 0 in k bits] to the above expression. Its possible drop is <=13; thus each branch is strictly increasing for T>=2, by the same slope inequality. Binary-search z, discard x=0, collect all exact matches. O(sqrt(X) log X) objective evaluations, each O(log X) digit work. A similar inverse with H=X/7 tests the upper member. This family cannot prove every odd count by itself: H(x)>=43+30x, so it realizes at most (X-43)/30 distinct lower counts up to X, at most 1/15 of the odd targets asymptotically. However the constructive bound is far denser than the commuting block mesh and all the witnesses are physical and paired.

## 4. Exact controls / next shape
32767 singleton words independently checked by the signed four-state update; a census of x=1..1048575 has 1020557 distinct H values (97.32799% of the address count, not of odd integers). All 143 admissible residue targets across M=3,5,7,8,13,19,21,26,37,42 have a backward finite controller of width <=18, starting from *every* (t,f even) modulo N. Three large-integer brackets per target verified (429 total). The test code below uses bitwise operations only on small quantities; the real bracket computation is BigInt.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const f=x=>{let a=0n,t=0n;for(const b of x.toString(2)){
 if(b==="0")a+=t+t%2n;t=2n*t+BigInt(b)}return a};
for(let x=1;x<32768;x++){let F=30,Z=13,H=43,S=0;
 for(const y of [...x.toString(2)].reverse()){
  if(y==="0"){F=2*F+Z;S=-Z}else{H+=F-S;F*=2;S=0}}
 if(BigInt(H)!==43n+30n*BigInt(x)+13n*f(BigInt(x)))throw Error("transfer")}
let tests=0,maxB=0;
for(const M of [3,5,7,8,13,19,21,26,37,42]){
 let N=4*M/gcd(4,M),n=N*N/2;
 for(let rho=0;rho<M;rho++){
  if(M%2===0&&rho%2===0)continue;
  let r=-1,g=-1;
  outer:for(let rr=0;rr<=12;rr++)for(let gg=0;gg<N;gg+=2)
   if(Number((43n+30n*BigInt(rr)+13n*f(BigInt(rr))+13n*BigInt(gg))%BigInt(M))===rho){r=rr;g=gg;break outer}
  if(r<0)throw Error("mod");
  let adj=new Int32Array(2*n);
  for(let i=0;i<n;i++){let t=Math.floor(i/(N/2)),a=2*(i%(N/2));
   adj[2*i]=((2*t)%N)*(N/2)+((a+t+t%2)%N)/2;
   adj[2*i+1]=((2*t+1)%N)*(N/2)+a/2}
  let levels=[new Uint8Array(n)];levels[0][g/2]=1;
  while(true){let prev=levels.at(-1),next=new Uint8Array(n),count=0;
   for(let i=0;i<n;i++){next[i]=prev[adj[2*i]]|prev[adj[2*i+1]];count+=next[i]}
   levels.push(next);if(count===n)break;if(levels.length>120)throw Error("width")}
  let B=levels.length-1,C=2n**BigInt(B);maxB=Math.max(maxB,B);
  const get=P=>{let t=Number(P%BigInt(N)),a=Number(f(P)%BigInt(N)),i=t*(N/2)+a/2,z=P;
   for(let j=B;j>0;j--){let b=levels[j-1][adj[2*i]]?0:1;z=2n*z+BigInt(b);i=adj[2*i+b]}
   if(z%BigInt(N)||f(z)%BigInt(N)!==BigInt(g))throw Error("suffix");return z};
  for(let q=0;q<3;q++){let T=C*2n**BigInt(12+q),X=T*T+BigInt(7919*q+103);
   let H=P=>{let x=T*get(P)+BigInt(r),h=43n+30n*x+13n*f(x);
    if(h%BigInt(M)!==BigInt(rho))throw Error("residue");return h};
   let lo=1n,hi=X/(30n*T*C)+2n;if(H(lo)>=X||H(hi)<=X)throw Error("bracket");
   while(hi-lo>1n){let mid=(lo+hi)/2n;if(H(mid)<X)lo=mid;else hi=mid}
   if(H(hi)===X)hi++;let a=H(lo),b=H(hi);
   if(!(a<X&&b>X&&X-a<200n*T*C&&b-X<200n*T*C))throw Error("final");tests++
  }
 }
}
console.log(tests,maxB);
```

Archive bridges: the [arbitrary-flank inverse S5960](https://github.com/eliottcassidy2000/each-problem/commit/05aab109b790cf1dbe8fa7e8c8c200ddd3c568ba) furnishes the monotone branch idea; [S5961 two-spoke sparsity](https://github.com/eliottcassidy2000/each-problem/commit/07c03667fb42fbe2c620bf62cf574769630c9fe6) rules out one tempting exact-gap patch in the original one-apex model; [signed cycle-polymer S5956](https://github.com/eliottcassidy2000/each-problem/commit/4b80606e6232accfb6a5b197a4e4602f833789bb) keeps named reflection bits rather than marginal path counts. Hardy S298's last-hole graph says why a literal renewable additive move would be decisive; here the two singleton directions are genuinely noncommuting, and not merely abstract congruence loops, but no renewable unit increment has been obtained. Fermat S6058 interleaves three switches and obtains independent linear coefficients, motivating addition of a new core preserving sevenfold proportionality rather than repeated commuting multipliers. Next target: enlarge the *paired* physical seed alphabet, compare exact inverse images, and look for series of additive renewal charts.
