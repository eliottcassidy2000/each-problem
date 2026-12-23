# S158: mixed-modulus height law for the one-apex bank

Status: proved fixed-modulus joint representation law, not distinct spectrum density. Source [S158 binary bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session158_creative_20261103/binary_bank/NOTE.md). Explicit priority: the unconditioned X ln 2+O(√X) representation mass was already proved in October Session 16 and generalized in [THM-4885](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4885-one-apex-join-representation-mass-pi2-over-12.md); the reflection bound (ln 2)/2 was also proved in the [Dec12 Kaczynski binary-clock note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kaczynski_transitive_apex_binary_clock_density_obstruction_20261212.md). Odd-modulus joint state equidistribution in height regions and dyadic conditional output mixing are established in [THM-5128](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5128-f1-by-value-local-densities-first-order-class-law.md). The extension here is an explicit mixed-modulus joint **input address and output count** height constant, using today's [Cauchy S176 full mixed-state reachability](https://github.com/eliottcassidy2000/each-problem/commit/4c16d34f0052dd3c97cedd73a7e7cbc7c0f43703). No novelty against the full literature claimed.

## Statement

S158 defines A(1)=2, A(2n)=A(n)+n, A(2n+1)=A(n)+1−[n odd] and F(n)=n+A(n), the actual strong one-apex Hamilton path count of the binary word n followed by 0. Let M=2^v q, q odd, g=gcd(2,M), and J=M/g, the number of eligible output classes. Write d=2^v and j=reverse_v(a mod d) (bit reversal of exactly v digits, with j=0 when v=0). Set

 L_a=j/d, U_a=(j+1)/d,
 I_a=ln((2−L_a)/(2−U_a)).

For each fixed M, there exists δ_M>0 such that as X→∞,

 # {n≥1 : F(n)≤X, n≡a mod M, F(n)≡r mod M}
   = (X/(q J)) I_a + O_M(X^(1−δ_M))

for every eligible r (all r for odd M, odd r otherwise). Ineligible r have zero count. This includes explicit dyadic lane bias: the input residue is *not* uniformly distributed among witnesses selected by count. For M=2, even addresses account for X ln(4/3)+o(X), odd for X ln(3/2)+o(X). For odd M, each input-output pair gets X ln 2/M²+o(X). For M=12, the four low-address lanes (a mod 4=0,1,2,3) have masses X times ln(8/7), ln(6/5), ln(7/6), ln(5/4); within each lane the three odd-part address choices and six odd output choices have equal asymptotic shares.

Summing over input addresses shows W_r(X)=X ln 2/J+O_M(X^(1−δ_M)). Complement-reversal preserves F and hence its residue, with O(√X) fixed words. So every eligible output residue class separately misses at least (1−ln 2)X/M−o(X) integers for even M, and (1−ln 2)X/(2M)−o(X) odd integers for odd M. This is only a one-apex restriction; no global Chan–Pak exclusion follows.

## Proof

**1. Geometry.** Let z(n) be the binary radical inverse 0.b_0 b_1 ... where b_i are bits of n from right to left, extended by zeros. The A recursion adds floor(n/2^(i+1)) at each zero bit below the highest one, and at most one per one bit. Top-bit credit is 2. Replacing each floor by its fraction costs O(log(2+n)) and the omitted infinite tail after the top bit costs O(1). Hence

 F(n)=n(2−z(n))+O(log(2+n)).

Fix the t low bits b; then z lies in the interval [reverse_t(b)/2^t, (reverse_t(b)+1)/2^t]. For n≤X, replacing z by that left endpoint changes F by O(X/2^t+log X). By counting arithmetic progressions of spacing 2^t, any boundary window |n(2−z_t(b))−X|≤E contains at most O(E/2^t+1) addresses with low tape b. Summing all b gives O(E+2^t). Restricting to b≡a mod d can only reduce this error. In particular the number of addresses in that dyadic lane with F≤X is

 Σ_(b mod 2^t, b≡a mod d) (X/2^t)/(2−z_t(b))
     + O(X/2^t+log X+2^t)
 = X I_a + O(X/2^t+log X+2^t),

because bit reversal sends those b bijectively onto grid points in [L_a,U_a), and the integrand is Lipschitz. Choosing 2^t≈√X proves O(√X) for the uncolored dyadic lane itself.

**2. Modular mixing.** Use Cauchy's S176 literal prefix state P,L,h, interpreted as current binary prefix, previous bit, actual path count. It starts at (0,0,1) and appending bit c gives P′=2P+c, L′=c, h′=h+(1−c)(P+L) mod M. The actual F after the final 0 is h+P+L. Cauchy proves simultaneous reachability of every admissible state with first bit 1 at all sufficiently large fixed prefix lengths, and his even-suffix reset works from every state (append a suffix whose integer is −2^s P mod M and even). Thus the Markov chain reading independent fair bits is irreducible. It has a self-loop at (0,0,1) under zero. The uniform law on the finite admissible set is stationary: for odd M, a specified target has exactly two preimages, one for each old L, under its uniquely specified appended bit; P is uniquely determined and h then uniquely determined. For even M, L=P mod 2, h is odd; for any admissible target there are two possible P solving 2P+c=P′, and each determines old L and h uniquely, with h remaining odd. In either case incoming total probability is one. The finite irreducible aperiodic Markov chain therefore mixes from any input at rate O_M(ρ_M^s) in total variation after s bits, for some 0<ρ_M<1. M=1,2 are trivial where needed, or follow the same full-coordinate argument.

Condition on a fixed high prefix and a fixed suffix of t≥v bits, with a free middle tape of s bits. After the free tape the state is within O_M(ρ_M^s) of uniform. Appending the prescribed suffix makes P mod d equal to its fixed suffix residue, but P mod q remains uniform because doubling is invertible mod q; shifts in h depend on P,L but keep h conditionally uniform on its eligible class set. The final 0 read h+P+L likewise has uniform eligible output for each P, since P+L is even if M is even. Consequently conditional on the prescribed low dyadic address, the probability of any fixed pair (P mod M,F mod M) consistent with that address is 1/(qJ)+O_M(ρ_M^s). This is the key point: uniformity of the joint pair is false without retaining the low-bit phase.

**3. Complete height cells.** Take t=floor(log₂ X/3). Partition 0≤n<X into complete blocks of length 2^(2t), fixing all higher bits, and in each block fix the low t bits. Each cell has t free middle bits. The incomplete terminal block costs O(2^(2t)), as does discarding the first block to ensure nonzero high prefix. In each cell n varies by ≤2^(2t) and z by ≤2^(-t). Thus the height test F≤X is constant except within a boundary strip |n(2−z_t)−X|≤O(2^(2t)+X/2^t+log X). By step 1 such cells have a total of O(X^(2/3)) addresses (widen the strip by the maximum cell diameter again if necessary). Every other cell is either entirely included or entirely excluded. The modular mixing estimate on the included cells has total error O_M(Xρ_M^t). The count of the included dyadic lane is X I_a+O(X^(2/3)). Multiplying by 1/(qJ) proves the assertion, with any δ_M≤min(1/3,−log₂ρ_M/3). The implied constant depends only on M. Neither a modulus-uniform spectral gap nor an estimate for growing M is claimed.

## Exact controls and a warning about finite mixing

For X=2^22=4,194,304 the exact S158 recurrence gives W=2,907,309 marked representations and 1,043,338 distinct odd counts. The old W main term is 2,907,270. Dyadic input mass: even 1,206,644 versus predicted 1,206,626; odd 1,700,665 versus 1,700,644. At d=4 the exact four masses in address order are 560085,764713,646559,935952; main terms rounded 560071,764712,646555,935932. At M=6,12,28,40, maximum individual pair relative errors against the asymptotic are respectively .08939, .12479, .86491, .07719. The large M=28 discrepancy is real: finite mixing at the 7-character is slow, consistent with the known THM-5128 rate. Do not mistake stationary law for small-size uniformity.

Replay:
```js
const X=2**22,A=new Uint32Array(X),mods=[2,4,6,12,28,40],
 counts=mods.map(M=>Array.from({length:M},()=>new Uint32Array(M))),
 seen=new Uint8Array(X+1);
A[0]=1;let W=0;
for(let n=1;n<X;n++){
 let p=n>>1;A[n]=A[p]+(n%2?1-(p%2):p);
 let f=n+A[n];if(f<=X){
  W++;seen[f]=1;mods.forEach((M,i)=>counts[i][n%M][f%M]++);
 }
}
if(W!==2907309||seen.reduce((a,b)=>a+b,0)!==1043338)throw Error("census");
for(let i=0;i<mods.length;i++){
 let M=mods[i],d=M&-M,q=M/d,g=M%2?1:2,err=0;
 for(let a=0;a<M;a++){
  let j=0,b=a%d;
  for(let v=d;v>1;v>>=1){j=2*j+(b&1);b>>=1}
  let E=X*Math.log((2-j/d)/(2-(j+1)/d))/(q*(M/g));
  for(let r=0;r<M;r++)if(g===1||r%2)
   err=Math.max(err,Math.abs(counts[i][a][r]-E)/E);
 }
 console.log(M,err);
}
```

## Structural dictionary

1. [S148 Pell plateau run law](https://github.com/eliottcassidy2000/each-problem/commit/868665a3f3d7a73113dc0e8681449bc6d523fae8) shows a mark whose law changes between run-count and vertex-count sampling. Here selecting by H rather than input length weights the dyadic address by reciprocal height, yielding the logarithmic lane constants.
2. [S157 ramified repeat-clock](https://github.com/eliottcassidy2000/each-problem/commit/c0d5beb46b5294d43593161e8c3de63416cf9792) has a critical fibre rather than full local output. Free middle digits restore all eligible output classes in the whole bank; a fixed periodic sublanguage need not mix.
3. [S149 normalized A000568 four bits](https://github.com/eliottcassidy2000/each-problem/commit/f62b4eac25516ef4fd3cad481caad5764a9502e2) likewise distinguished a named binary read from coarse count statistics.
4. Cauchy's exact modular state count is the finite information needed before applying the height restriction. The historical [F1 bilinear law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5128-f1-by-value-local-densities-first-order-class-law.md) gives biased local densities after bilinear gluing. This is the input mixed-state law, which can be pushed through such a gluing only with its shared dyadic phase retained.

Next: extend the phase-weighted law to two-bank bilinear joins with simultaneous mixed modulus, and quantify the mixed-modulus rate. No pointwise prime coverage or global gap closure.
