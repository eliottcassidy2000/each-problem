# F6 base16 index 320: three missing Fourier coefficients

Transfer 282 extends [index-320 two-moment construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_320_coset_two_moment/README.md). We keep the SAME physical three-value palette and subgroup index, and cancel the next top coefficient too.

Let q=67280421310721, g=18961425296881 of order 320, L=(q−1)/320=210251316596, a=-3925790548241 and b=-4206121374209. These are realized by anchor 40663, rare 31092 and majority 162, all base16 cube masks in residue 242234 modulo p=274177. As before a+255b=0 mod q.

New zero-coset set Z (indices for powers of g) is
[1,16,19,22,23,30,36,38,39,42,45,46,48,57,65,73,74,77,83,92,105,107,113,121,125,127,129,131,135,141,156,157,176,179,182,183,190,193,196,198,199,202,205,206,208,217,220,233,234,237,243,252,257,265,267,273,281,285,287,291,295,301,316,317].
There are 64 distinct indices, excluding zero, with
  Σ_{i∈Z} g^i = Σ_{i∈Z} g^(2i) = -256 mod q,
  Σ_{i∈Z} g^(3i) = 67280404533505 != -256 mod q.
For t=x^L define f(0)=0 and on nonzero x use a at t=1, zero on Z, b elsewhere. There are 255 common labels. For j=0 the value count gives a+255b=0. For 1<=j<320, Σ_t t^j f = (a−b)−bΣ_Z t^j. Thus moments 0,1,2 vanish and 3 does not. A polynomial P on μ_320 has coefficient of t^(320−j) (indices reduced mod320) equal to moment j /320 by root orthogonality. At j=0 this corresponds to the constant coefficient, which is zero, ensuring f(0)=0. The degree is therefore exactly 317 L = **66,649,667,360,932**, an improvement of 210,251,316,596. Since the archive proves indices <320 cannot cancel even the first two top coefficients, index 320 is the sharp entrance for THREE missing coefficients as well.

Every one of the 32 distinct physical b values in the earlier palette relation supports this same pattern, and multiplying all coset labels by any t0∈μ_320 gives 320 different rare positions. This yields at least 10,240 different anchored polynomial phases of this exact degree, without counting the two physical palette occurrences for each b twice. Not an exact total count.

## Construction and why the next odd moment needs a different repair
Retain the old fixed compensator Z0={220,1,65,129,193,257}. It consists of -256 and a whole fifth-root coset. For any j=1..4, its power sum is (-256)^j (the fifth-root sum vanishes). Pad with 29 disjoint antipodal pairs, avoiding the six occupied pairs and the marked rare pair. Every odd moment is unaffected by this padding. The second-moment constraint reduces to picking 29 distinct pair labels k∈[0,159] with sum of weights 2g^(2k) equal to -256−(-256)^2 mod q. Exactly one matching found by an eight-list meet-in-the-middle search is:
[16,83,46,30,157,38,74,45,105,113,135,107,131,156,125,77,141,42,57,92,36,39,121,48,73,22,19,23,127].
For discovery, partition the eligible pairs into five blocks of 17 (choose 4) and three of 22 (choose 3). Split the target correction across the list sums, match neighboring lists within centered intervals of radii q/4000 then q/8000000, then match exact complements. The explicit witness is a complete proof independent of the randomized discovery. The fourth missing coefficient is impossible within THIS fixed compensator plus antipodal padding family, since its cube sum is (-256)^3 ≠ -256. A different marked odd-moment repair is required. Distinguish these Fourier moments Σ t^j f(t) from the [value-power moments Σ f(t)^j](https://github.com/eliottcassidy2000/each-problem/commit/5da956ad71a406c7cb6e1b282afb2e77e4bfc697) studied in transfer 281, which govern the much stronger half-degree barrier.

## Exact verification
```js
const p=274177n,q=67280421310721n,L=(q-1n)/320n,g=18961425296881n;
const mod=x=>(x%q+q)%q, pow=(a,n)=>{let z=1n;for(;n;n>>=1n,a=a*a%q)if(n&1n)z=z*a%q;return z};
if(pow(g,320n)!==1n||pow(g,160n)===1n||pow(g,64n)===1n)throw Error("order");
let cube=m=>Array.from({length:16},(_,i)=>(m>>i)&1?16n**BigInt(i):0n).reduce((a,b)=>a+b,0n);
let x=cube(40663),y=cube(31092),z=cube(162);
if(x%p!==y%p||x%p!==z%p)throw Error("fiber");
let a=(y-x)/p,b=(z-x)/p;if(mod(a+255n*b)!==0n)throw Error("ratio");
let r=[1n];for(let i=1;i<320;i++)r.push(r.at(-1)*g%q);
let Z=[1,16,19,22,23,30,36,38,39,42,45,46,48,57,65,73,74,77,83,92,105,107,113,121,125,127,129,131,135,141,156,157,176,179,182,183,190,193,196,198,199,202,205,206,208,217,220,233,234,237,243,252,257,265,267,273,281,285,287,291,295,301,316,317],S=new Set(Z);
if(Z.length!==64||S.size!==64||S.has(0))throw Error("support");
let moments=[];for(let k=0;k<=3;k++)moments.push(mod(r.reduce((s,t,i)=>s+(i===0?a:S.has(i)?0n:b)*t**BigInt(k),0n)));
if(moments.slice(0,3).some(Boolean)||moments[3]===0n)throw Error("moments");
console.log(moments.map(String),String(317n*L)); // 0,0,0,63354759324674; 66649667360932
```

## Fresh archive lenses
- [opus:2026-03-21:S148](https://github.com/eliottcassidy2000/math/commit/d932543d429fa91364aa5c56f24dbadff5a89960): opus-2026-03-21-S148: quaternion redesign — edge deployment 3B→12B on phone, quat+Q4 = 7B in 800MB, full analysis of where savings matter
- [klein:2026-07-01:S92](https://github.com/eliottcassidy2000/math/commit/b33687658745ed02e0397722177185319b76d53b): klein-2026-07-01-S92: THM-601 (Cap-Universe Nest Lemma canonized: gcd reduction + origin nest + mediant criterion + exhaustive exact proof; hp0cap cap side closed-form; one-ladder unification; L_y comparison rationalized) + Lean NestTelescope.lean SORRY-FREE (nest-chain telescoping identity via induction_on_min) + sLRC-strength audit (band-emptiness PINNED-ONLY flag -- tower recursion needs phased defect budget; deviation lemma = sLRC-grade floor). HYP-3839 delivered
- [opus:2026-07-19:S397](https://github.com/eliottcassidy2000/math/commit/2355567dd6a7d908fc01fb2b59a863615c119d00): opus-2026-07-19-S397: close-out -- THM-1240 (1/14,3/41) not settled; interval forces D>=4 (exact) + 4/55 is the Farey mediant/canonical target + ~12,400 families zero hits + the obstruction named (bound D) + THM-1235 amended + script + HYP-7830 + session log
The quaternion memory-versus-compute audit is a good warning that a single savings metric must not be overinterpreted: lowering the top degree isn't solving the whole first-degree problem. The cap-nest cubic-leg engine retains signed resonance triples, exactly the sort of named higher moment needed after the old mean cancellation. The 1/14–3/41 Farey entrance identifies a sharp first admissible index without proving occupancy; our explicit witness goes further for this particular index. Shannon's [fixed-port weighted mixed modulus theorem](https://github.com/eliottcassidy2000/each-problem/commit/48edf8233f8106e97784f74d1d0fcf889a57d70d) likewise distinguishes actual digit histories from fixed parity; here even padding cannot affect the remaining odd moments. No Fermat-prime cutoff or π approximation result claimed.
