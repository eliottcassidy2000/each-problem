# Hyperbolic heptagon: every capped paid-root tree is dense in the marked arithmetic topology

2026-12-30 Shannon. In response to Eliott's heptagon and degree-two-Moore/ternary-tree direction. Builds on Hadamard's literal three-child cursor graph with the seven-sheet voltage, Ramanujan's affine semigroup and phase conservation, and Parmenides's unrestricted inverse-cylinder saturation [719bcb6](https://github.com/eliottcassidy2000/each-problem/commit/719bcb6e592475c37046c701d0a0cdd213d26d1d). The new result is saturation **inside the bit-length-capped 7/4 paid-return forest**, with an explicit height bound and a rigidity theorem for continuous local Lyapunov potentials. It is not a proof of Collatz.

## 1. Geometry and exact waiting holonomy

C₇ is the degree-two Moore graph of diameter three, with 2·3+1 vertices. The regular heptagon of {7,3} has angle 2π/3 and area π/3 in curvature −1. The trivalent skeletal graph has a binary forward universal cover, not a three-child forward tree. To realize a ternary tree use Hadamard's cursor graph: for each integer odd unit x, exactly two exponents in 1..6 produce an odd *unit* predecessor P_k(x)=(2^k x−1)/3; the third legal class produces a multiple of three. The two live branch symbols plus the waiting symbol W (increase chosen exponent by six) form three descendants. The cursor unfolding is isomorphic as a rooted ternary tree to the abstract Berggren-address tree, but W is a delay, not a new physical orbit vertex. Heraclitus's right-angled {7,4} reflection construction gives a real hyperbolic F₂ Cayley-tree carrier. The arithmetic maps P_k themselves fix infinity in the upper half-plane; hence their metabelian affine group is not the free reflection group, as Ramanujan independently observed. The correct transport is a *marked isometry cocycle* rather than a full group conjugacy.

The new compatible waiting mark is concrete. If z=P_k(x), then P_(k+6)(x)=64z+21. Let W(z)=64z+21. For any r≠0,
3W^r(z)+1=64^r(3z+1),
v₃(W^r(z)−z)=1+v₃(r).
For r>0 this is elementary lifting of exponent since v₃(64−1)=2; differences of iterates follow by translating the starting point. Thus on each fixed unit residue mod3, W is a single cycle of length 3^(h−1) modulo 3^h. The labels of these cycles are compatible across levels and their inverse limit identifies the waiting coordinate with the 3-adic odometer. The two live starting exponent classes hit the two unit residue classes mod3 because the three parity-compatible powers of 2 run over all three lifts mod9.

Keep the heptagon debt phase φ∈Z/7. W changes the inverse voltage 7−4k by −24≡4 mod7, so the joint residue/phase cycle has length exactly 7·3^(h−1), with both registers returned but the *unwrapped* debt changed by −168·3^(h−1). There is a corresponding real dilation by 64^[7·3^(h−1)] on the shifted coordinate z+1/3 (a hyperbolic translation). This is the all-depth counterpart of the old 42-state phase and the independent 14-step chart, not an identification of the arithmetic group with the triangle group.

## 2. The capped-tree cylinder theorem

Let x be ANY positive odd integer not divisible by 3, mark its phase in C₇. Let s,h≥1 and u_* be any odd unit class modulo 2^s3^h. Prescribe any phase difference in C₇. Then arbitrarily large positive members of that class reach x by successive first returns of the accelerated 7/4 debt walk; **every block satisfies the physical bit-length cap** floor((4/7)log₂(start)). The total number of accelerated odd steps is at most s+1. A witness exists with height at most x·2^[5s+2h+21+14·3^(s+h)]. No uniform bound on that witness density or on the cost of steering down to the root is claimed.

Proof. Denote shortcut T(n)=n/2 on even n, (3n+1)/2 on odd n. Take the least positive representative u₀ of the desired class modulo 2^s3^h, and if T^s(u₀) is even add 2^s3^h. This does not change any of the first s shortcut parity bits, and toggles the parity at the endpoint (the affine slope is 3^a/2^s with a odd-step count). Thus obtain u₀<2^(s+1)3^h with z₀=T^s(u₀) positive odd. The first bit is odd, so a≥1 and z₀ is a unit mod3. Indeed after the first odd operation divisibility by 3 never returns. Moreover z₀<2^(2s+1)3^h because T(n)≤2n.

Fix the refined progression u=u₀+2^(s+1)3^h t. Every member has the same parity word (and endpoint odd), and
T^s(u)=z₀+2·3^(a+h)t.

Choose a last inverse exponent k so that z=P_k(x)≡z₀ mod 3^(a+h). This is equivalent to 2^k x≡3z₀+1 mod3^(a+h+1). The powers of 2 run through all units of that odd prime-power modulus (order 2·3^(a+h)); the right side divided by x is a unit. Every solution has the matching parity, and choosing a residue of k modulo 7 specifies the total inverse debt phase 7(a+1)−4(s+k) mod7. By CRT the full solution class has period 14·3^(a+h). Choose k≥K₀=4s+2h+20 in this class, with k<K₀+14·3^(a+h). We can also take arbitrarily larger k in the same class.

The odd z is thus congruent to z₀ modulo 2·3^(a+h). The equation above has exactly one integral t, positive for this k because z≥2^(k−2)x>z₀. The constructed u is positive and in the requested cylinder. The complete accelerated sequence consists of the a odd transitions in the s-shortcut prefix, followed by z→x with exponent k. Every nonempty reversed accelerated suffix contains this last exponent, hence has total valuation ≥k>7(a+1)/4. This makes the final forward debt a strict global minimum across the finite word. Taking the first nonpositive return and repeating therefore factors the whole word into first-paid blocks ending exactly at x. To justify the actual cap, every state before x is at least z/2^s (because T≤2) and hence exceeds 2^[7(a+1)/4]; each block has at most a+1≤s+1 odd steps, so it lies within the designated cap. All such intermediate starts exceed 256, and x cannot have appeared earlier since z/2^s>x. Finally u≤2^s z+u₀≤2^(k+s+1)x, giving the stated height bound. QED.

This is stronger than unrestricted density: at an unpaid terminal it describes actual capped-terminal fibers, including the very short-root fibers that remain in the physical birth-tariff problem. It does NOT show that a positive proportion of a shell has this property, nor that other components exist. The enormous one-jump cost is consistent with a very sparse tree.

## 3. Rigidity of local Lyapunov potentials, even after physical cutoff

Give the positive odd units the topology induced by congruence mod2^s and mod3^h at all finite levels, times the discrete C₇ phase. Suppose a real-valued function F on this space is continuous (not necessarily extendible to the whole compact product), and nonincreasing along every physical capped paid return, with phase transported by its exact debt. Then F is constant.

For arbitrary positive marked roots x,y, the theorem supplies a sequence of marked capped ancestors of x converging to y in this topology. Along their forward paid paths F(ancestor)≥F(x). Continuity yields F(y)≥F(x); interchange x and y. No escape hypothesis, Haar integration, or assumed bounded potential is needed. In particular no finite residue-and-heptagon certificate that depends only on a bounded depth of these two arithmetic trees can be a nonconstant globally monotone descent function, even on the actual capped graph. The analogous reverse inequality has the same consequence. Archimedean height, nonlocal joins, a discontinuous function, or a genuinely signed comparison between separately named terminal fibers must enter any such proof.

This does not negate finite certificates on a finite height region; it says they cannot be extended to a global monotone potential merely by keeping the same finite arithmetic chart. The argument supplies a precise new boundary condition for the geometric program, but does not provide the required height-sensitive estimate.

## 4. Exact replay and provenance

The following checks every admissible cylinder s≤3,h≤2 at roots 1,5,11 in all seven output phases. It verifies actual odd trajectories and every paid block's cap, not only endpoint residues. It returns 1176 checks, maximum selected k=3417 and maximum number of paid blocks=2 in this particular bank.

```js
const T=x=>x%2n?(3n*x+1n)/2n:x/2n;
let checks=0,maxK=0,maxBlocks=0;
const mod=(v,m)=>(v%m+m)%m;
for(const root of [1n,5n,11n])for(let s=1;s<=3;s++)for(let h=1;h<=2;h++){
 const P=2**s*3**h,M=BigInt(P),guard=2n*M;
 for(let r=1;r<P;r++)if(r%2&&r%3){
  let u0=BigInt(r),z0=u0,a=0;
  for(let i=0;i<s;i++){a+=Number(z0%2n);z0=T(z0)}
  if(z0%2n===0n){u0+=M;z0=u0;a=0;for(let i=0;i<s;i++){a+=Number(z0%2n);z0=T(z0)}}
  if(z0%2n!==1n||z0%3n===0n)throw Error("odd endpoint");
  const m=3n**BigInt(h+a),den=3n*m,period=14*Number(m),K0=4*s+2*h+20;
  let pow=2n**BigInt(K0)%den;
  const found=Array(7).fill(null);
  for(let k=K0;k<K0+period;k++){
   if(mod(pow*root-(3n*z0+1n),den)===0n){
    let p=Number(mod(BigInt(7*(a+1)-4*(s+k)),7n));if(found[p]===null)found[p]=k;
   }
   pow=pow*2n%den;
  }
  if(found.some(x=>x===null))throw Error("missing phase");
  for(let p=0;p<7;p++){
    let k=found[p],z=(2n**BigInt(k)*root-1n)/3n;
    let t=(z-z0)/(2n*m);
    if((z-z0)%(2n*m)!==0n)throw Error("noninteger t");
    let u=u0+guard*t;
    if(u<=0n||mod(u,M)!==BigInt(r))throw Error("physical");
    let x=u,debt=0,block=0,blocks=0,initial=x,total=0;
    while(x!==root){
       if(x<1n)throw Error("positivity");
       let y=3n*x+1n,kk=0;while(y%2n===0n){y/=2n;kk++}
       block++;total++;debt+=7-4*kk;
       if(debt<=0){
          if(initial < 2n**BigInt(Math.ceil(7*block/4)))throw Error("cap");
          debt=0;block=0;initial=y;blocks++;
       }
       x=y;if(total>s+1)throw Error("did not hit");
    }
    if(debt!==0||block!==0||total!==a+1)throw Error("unfinished");
    checks++;maxK=Math.max(maxK,k);maxBlocks=Math.max(maxBlocks,blocks);
  }
 }
}
console.log({checks,maxK,maxBlocks});
```

Archive lenses: [Berggren ternary structural boundaries](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/ternary_berggren_20260925.md) explicitly warns against confusing equal addresses with preserved labels; [the earlier binary/ternary curvature pivot](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/pivot_six_s90w.py) is an analogy now replaced by a real heptagon groupoid; [two-place fixed-point observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_mediant_tree_K_20260930.md) inspired the doubled precision gate. The fresh [prime-power clock isometry](https://github.com/eliottcassidy2000/each-problem/commit/8f20510b32abd0e3118d9e3027953c01e46ee9f7) is the exact LTE mechanism here. No proof of unrestricted Collatz, Chan–Pak or existence of a degenerate geometric boundary is claimed.
