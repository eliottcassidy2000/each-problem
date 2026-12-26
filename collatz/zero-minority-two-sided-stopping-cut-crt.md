# Zero-minority Collatz: sharp stopping-cut counts and a literal two-sided CRT

An exact finite-prefix result for the expanding shortcut parity class consisting of blocks 1^a0, a∈{A,A+1}, A≥2. It does not exclude an infinite positive seed. It combines the [backward valuation decoder](https://github.com/eliottcassidy2000/each-problem/commit/c014fd6db5a7e834fcdfa8de9055049410e492cf) with a variable-length cut, rather than multiplying the two densities of **one and the same** word.

## 1. Stop at consumed bits, not at block count

For the shortcut x→(3x+1)/2 at odd x and x→x/2 at even x, a complete block of a odd steps then one even step is characterized by v₂(x+1)=a at its start. Its inverse on the endpoint z is x=2^a(2z+1)/3^a−1, an affine map on Z₂ whose contraction is 2^(−a−1); it lands entirely in the correct guard. Thus any forward block prefix of ordinary parity-bit cost E=Σ(a+1) occupies exactly one x-cylinder mod 2^E. In the coordinate w=2x+1 it is one cylinder mod 2^(E+1).

Take the prefix-free cut that first reaches E≥H. Every leaf has H≤E≤H+A+1. Set d₂ by 2^(−d₂(A+1))+2^(−d₂(A+2))=1. Giving each edge its factor 2^(−d₂(a+1)) makes the terminal weights sum to exactly one (the cut is finite and exhaustive on the binary choice tree). Hence the cut has Θ_A(2^(d₂ H)) leaves. The number of physical starts in any interval of integer length X that pass this cut is at most

    O_A((1+X/2^H) 2^(d₂ H)).

If X≥2^(H+A+1) the two-sided constant-order counterpart holds: each cylinder occurs between X/2^(H+A+1)−1 and X/2^H+1 times, and using floor X/m≥X/(2m) when X≥m yields the lower bound. Taking H=floor(log₂X) gives the upper bound O_A(X^d₂) on all infinite boundary starts up to X; reducing H by A+1 yields matching finite-prefix order at comparable resolution, not for infinite survivors. For A=2, d₂=0.287760787…, improving the fixed-block cutoff exponent 0.292822… without using any orbit independence.

## 2. Concatenate distinct past and future cuts at the same physical endpoint

The w map is F_a(w)=3^a(w+1)/2^(a+1). After release w is in 3Z₃; its branch is recovered by v₃(F_a(w))=a. Cut the backward decoded word when the first S≥K ternary digits have been consumed. Here K≤S≤K+A. Its named residue is obtained by composing the chronological F_a maps on 0; it is a cylinder mod 3^(S+1). Distinct reversed cut words are disjoint by unique decoding and prefix-freeness. With d₃ defined by 3^(−A d₃)+3^(−(A+1)d₃)=1, there are Θ_A(3^(d₃ K)) backward cut leaves by the same unit-mass calculation. At A=2, d₃=0.255958883….

Now choose a past cut word and a **different, subsequent** future cut word. They may be chosen independently as labels: CRT gives exactly one endpoint w class modulo

    2^(E+1) 3^(S+1).

This is a literal physical class at sufficiently large w. Membership in the past class makes each backward step x'→x integral in the w coordinate by division by 3^a. From an odd endpoint w' each predecessor w=2^(a+1)w'/3^a−1 is odd and has v₂(w+1)=a+1, exactly the block guard. Membership in the future class makes w odd and gives all future guards. Positivity of a past predecessor is automatic once w>10·3^(K+A): writing B for the product of real branch multipliers, one has w=B(w₀+c), with B≤3^S and 0<c≤9, since each real multiplier is at least 9/8. Then w₀>1, and all intermediate states are positive. Future blocks starting at positive odd x≥1 and guarded lengths a≥2 stay positive. Thus no extra dyadic reservation is hidden in the past word.

Every endpoint belongs to at most one such pair of cut words. Consequently in any integer interval of length Y the number is at most

    O_A((1+Y/(2^H3^K)) 2^(d₂ H) 3^(d₃ K)).

On [Y,2Y), for Y≥C_A·2^H3^K, this is also an order-sharp lower bound: choose C_A large enough to pay the positivity threshold and the largest modulus; then each class occurs Θ_A(Y/(2^H3^K)) times. These are **finite** histories on both sides. They do not put a seed ≤X at the origin for a freely chosen past word. Indeed w=B(w₀+c) restricts the actual height interval word by word, and B=3^S/2^(S+r) depends on the same past cost. The proof does not multiply independent probabilities for two measurements on that one segment.

### Integer replay

The tests build both cylinders independently, solve their CRT class, raise a representative by the exact combined modulus, then decode the past and execute the future on actual positive integers. Overshoots are checked by the recursive stopping rule, not by assuming fixed numbers of blocks.

```javascript
const red=(x,m)=>((x%m)+m)%m;
function inv(a,m){
  let b=m,u=1n,v=0n;
  while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}
  if(a!==1n)throw Error("nonunit");return red(u,m);
}
function cut(A,t,delta){
  if(t<=0)return [[]];
  return [A,A+1].flatMap(a=>cut(A,t-a-delta,delta).map(x=>[a,...x]));
}
const val=(x,p)=>{let j=0;while(x%p===0n){j++;x/=p;}return j;};
let checked=0;
for(let A=2;A<=4;A++)for(let H=1;H<=9;H++)for(let K=1;K<=8;K++){
 for(const future of cut(A,H,1))for(const newest of cut(A,K,0)){
  const pow=a=>3n**BigInt(a),tw=a=>2n**BigInt(a+1);
  const E=future.reduce((s,a)=>s+a+1,0),S=newest.reduce((s,a)=>s+a,0);
  const m2=2n**BigInt(E+1),m3=3n**BigInt(S+1);
  let b2=1n,b3=0n;
  for(const a of [...future].reverse())b2=red(tw(a)*b2*inv(pow(a),m2)-1n,m2);
  for(const a of [...newest].reverse())b3=red(pow(a)*(b3+1n)*inv(tw(a),m3),m3);
  const w=b2+m2*red((b3-b2)*inv(m2,m3),m3)+12n*m2*m3;
  let u=w;
  for(const a of newest){if(val(u,3n)!==a)throw Error("branch");
    u=tw(a)*u/pow(a)-1n;
    if(u<=1n||u%3n||val(u+1n,2n)!==a+1)throw Error("past guard");}
  u=w;
  for(const a of future){
    if(val(u+1n,2n)!==a+1)throw Error("future guard");
    u=pow(a)*((u+1n)/tw(a));
    if(u<=1n||!(u&1n))throw Error("future endpoint");
  }
  checked++;
 }
}
if(checked!==3015)throw Error(String(checked));
```

Archive lenses: [the one-cut ternary prefix/tail](https://github.com/eliottcassidy2000/math/commit/4b105ff5aac2082517dbc5e6dfc0e4b9667e0bdb) suggests stopping by consumed digits; [prime-power Smith carry bits](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) distinguish an exact phase from the number of branches; and [named unit-distance contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687) suggest verifying the literal shared vertex rather than two marginal counts. The [peer's least physical K4 prefixes](https://github.com/eliottcassidy2000/each-problem/commit/eea054773e782872b2a128a9f67bb8ee9ef6615a) provide an independent test of the forward guard. Next: bound the joint CRT residue *inside the inverse image of a fixed original height interval*, rather than in intervals long enough to contain every congruence class.
