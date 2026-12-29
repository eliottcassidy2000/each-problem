# Inserted signed clocks all share one drift; exact quadratic Walsh law

Transfer 574/5415, chronological index 5221, opus 2026-11-05 S80 [session close](https://github.com/eliottcassidy2000/math/commit/b87ec23f8899d1a6231d95c6089892c83d58c8eb). **Proved for the O/Z one-apex signed grammar.** Extends THM-4882/HYP-9475(C) and the append-only clock uniqueness of THM-4883. It eliminates even the fixed-suffix insertion version of a two-coprime-clock shortcut. It does not eliminate two-apex grammars or variable-slope constructions.

Archive sources: [signed-response classification and tail transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_response_2adic_structure_20261105/PROOF.md), [source digit-block transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/source-digit-blocks/DIGIT_BLOCK.md), [modular gadgets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/modular-gadget-universality/PROOF.md). The peer [physical-bit Hamilton Walsh law](https://github.com/eliottcassidy2000/each-problem/commit/617689060cf489b8748f3a108c861f236a04a351) similarly distinguishes degree-two named characters from a scalar average. The prior [square-root witness bound](https://github.com/eliottcassidy2000/each-problem/commit/804736b6007addfad3a52748ee9f712d9d66bd17) spends a physical clock length; the new insertion invariant explains why no alternative fixed placement gives an independent coprime drift.

## 1. Insertion classification with actual first seam

Let F_{a,b}(n)=a n-b g(n), gcd(a,b)=1, 0<a/b<1, and b=2^s b' with b'>1 odd. Let O:n->2n, Z:n->2n−1 and epsilon=1 for Z, 0 for O. The g updates are 0 for O and n−E for Z, E=n mod2. A suffix Q of l letters has transferred numerator a_Q=2^l a−b A_Q, A_Q=sum epsilon_i 2^i. Its formula is

    F_{a,b}(n.Q) = F_{a_Q,b}(n)+const_Q+b epsilon_first(Q) E,

with epsilon_first(empty)=0. This follows by successive single-letter affine substitutions; only the first letter sees the initial parity.

Fix a nonempty block W of length k, and a physical head n>=2. Consider F_{a,b}(n.W^h.Q), h>=1. Once h>=1 the input parity for the next copy of W is its last epsilon e_W. The difference (new minus old) per subsequent copy equals

    [a_Q(2^k−1)−b A_W] n_h + C,

where n_h=2^(kh)(n−u_*)+u_*, u_*=R_W/(2^k−1), R_W=sum epsilon_i 2^(k−1−i). Since n>=2>u_*, this difference is independent of h iff its displayed coefficient is zero. Equivalently, the tail slope lies in (0,1) (endpoints impossible because b'>1), l>=s, and W is a power of the unique primitive period word for a_Q/b after reduction. The slope is uniquely the fractional part of 2^l a/b, since A_Q is an integer and 0<a_Q/b<1.

When l>=s that reduced denominator is b'. As l advances, the fractional parts are rotations of one periodic binary expansion, and the primitive W words are cyclic rotations of the same reversed-digit period. Thus the stabilized decrement per primitive period is a single K_* times 2^s, as proved by the rotation-invariant formula below. If W is a j-th power, decrement is j 2^s K_*. No two fixed-suffix insertion clocks at the same original slope have independent primitive drops. Longer periods cost proportionally longer physical words.

The first change differs from the stabilized one only by the exact seam

    F(n.W.Q)−F(n.Q) = −j 2^s K_* + b(E−e_W)(epsilon_first(W)−epsilon_first(Q)).

Indeed the W transform has one first-parity term b epsilon_first(W) E; the suffix's term changes b epsilon_first(Q)(e_W−E). This includes empty suffix and a weak intermediate input. All later copies have the correct cyclic parity, so the seam does not recur. If the final source must be strong, impose the final Z as in the source dictionary; this only restricts the permitted insertions. The integer K_* is even since a stabilized step preserves output parity.

This classifies constant per-copy drift even for a fixed single physical head, rather than presupposing a universal input-independent translation. It does not classify words whose lengths, slopes or suffixes change with h, or non-O/Z grammar operations.

## 2. Rotation, complement, and pair-distance formula

For a reduced odd-denominator interior (0,1) slope A/b, let eps be its cyclic primitive word of length k. The unique real orbit u_i in [0,1] satisfies u_(i+1)=2u_i−eps_i and has u_0=R_W/(2^k−1). Substituting n_i=2^i(n−u_0)+u_i into the g updates and using the zero growing coefficient gives the stabilized decrement

    K=b sum_i eps_i (u_i−eps_(i−1)).

This is cyclically invariant. It also agrees for the complementary word: replacing eps by 1−eps and u by 1−u changes the difference of the two sums to sum_i(u_i−eps_(i−1))=0, because summing the recurrence gives sum u=sum eps. Thus complementary slopes A/b and (b−A)/b have exactly the same stabilized clock drop even if one phase starts on the wrong parity.

Let R count circular 0->1 transitions and S=sum_i u_i(1−u_i). Squaring eps_i=2u_i−u_(i+1) and summing yields

    sum eps_i u_i=(3 sum u_i^2+sum eps_i)/4,

and sum eps_i eps_(i−1)=sum eps_i−R. Therefore

    K/b = R−3S/4.

For D_d=sum_i (eps_i−eps_(i+d))^2 (cyclic Hamming distance), R=D_1/2 and

    S=(1/3) sum_{d>=1} 2^(−d) D_d.

To see this, expand u_i=sum_{j>=0}eps_(i+j)/2^(j+1) and use the weighted pair variance identity (one half of the ordered double sum of squared differences). The coefficient for d>=1 is sum_{j>=0}2^(−(j+1))2^(−(j+d+1))=2^(-d)/3. Group the periodic D_d modulo k. Hence, exactly,

    K/b = D_1/2 − [sum_{d=1}^{k−1} 2^(k−d) D_d]/[4(2^k−1)].

Positivity for a mixed cyclic word follows also from D_d<=dD_1 and sum_{d>=1}d2^-d=2: at d=k the inequality is strict because D_k=0 while D_1>0. Constants give zero. Formula uses actual named cyclic pair distances, not just the number of runs. It is an exact quadratic Walsh polynomial in independent signs of the bits.

## 3. Exact random-word moments at the Mersenne denominator

Take all 2^k words uniformly, k>=2, with the unreduced denominator M=2^k−1, allowing endpoints and nonprimitive words. The corresponding period k clock has decrement K (raw denominator M; do not confuse it with a primitive reduced clock). Set

    c_d = (M/2) 1_{d=1} − 2^(k−d)/4, 1<=d<k.

Then K=sum c_d D_d. E D_d=k/2 for nonzero d mod k. Summing coefficients gives the exact mean

    E K = k 2^(k−3).

For signs X_i=1−2eps_i, D_d=k/2−(1/2)sum_i X_i X_(i+d). Degree-two Walsh characters for distinct unordered pairs are orthogonal. For each circular distance t<k/2 there are k unordered pairs, each with coefficient −(c_t+c_(k−t))/2. If k even, opposite pairs number k/2 and have coefficient −c_(k/2). Thus

    Var K = (k/4) sum_{1<=t<k/2} (c_t+c_(k−t))^2
          + 1_{k even} (k/2)c_(k/2)^2.

In particular Var(K/M)/k -> (1/4)[(3/8)^2+(1/16)sum_{t>=2}4^(−t)] = 7/192. Dominated convergence follows from geometric decay of the coefficients away from t=1 and the vanishing opposite-pair term. Normalized mean E(K/M)/k ->1/8. Hence K/(kM) ->1/8 in probability by Chebyshev. The 1/8 is a genuine exact first-moment scale in this binary clock model, not a proof of another conjecture involving 1/8.

Sample means/variances: k=2 (1,1), k=3 (3,3), k=4 (8,27), k=5 (20,162.5), k=8 (256,18892), k=12 (6144,7337730). All rational exact. This is a distribution over all binary words, not equidistribution of reduced rational slopes of prime denominator.

## 4. Replay and status

All 8,188 masks of lengths 2..12 were checked directly against the correlation formula and exact integer moments. A separate 6,144 checks across reduced denominators 3..35, six suffix lengths and four initial heads validate the rotation-invariant stable decrement and the signed first-seam formula. The proof covers even denominators by slope transfer (not separately included in this finite bank).

No positive Hamilton-count lowering clock exists by the archived induced-deletion monotonicity, and this analysis supplies no new exact positive values. It closes only the fixed-suffix O/Z coprime-drift escape. New nonlinear variable words or two-apex systems are still possible.

```js

let checks=0, seams=0, moments=[];
const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function app(s,w){let [x,g]=s;for(let bit of w){if(bit==="0")g+=x+(x&1n);x=2n*x+BigInt(bit)}return [x,g]}
function F(a,b,s){return a*(s[0]+1n)-b*s[1]}
function mk(a,b){let k=1,z=2n;while(z%b!==1n){z*=2n;k++}let A=a*(z-1n)/b,w="";for(let i=0;i<k;i++)w+=((A>>BigInt(i))&1n)?"0":"1";return w}
for(let k=2;k<=12;k++){let B=1n<<BigInt(k),b=B-1n,S=0n,S2=0n;
 for(let a=0n;a<B;a++){let eps=Array.from({length:k},(_,i)=>Number(a>>BigInt(i)&1n)), w=eps.map(e=>1-e).join(""), s=[2n,3n];let u1=app(s,w),u2=app(u1,w),K=F(a,b,u1)-F(a,b,u2), D=d=>eps.reduce((acc,e,i)=>acc+(e!==eps[(i+d)%k]),0), C=b*BigInt(D(1))*2n;for(let d=1;d<k;d++)C-=(1n<<BigInt(k-d))*BigInt(D(d));if(4n*K!==C)throw Error("correlation"); S+=K;S2+=K*K;checks++;
 }
 // exact mean and variance with coefficients scaled by four
 let V16=0n, c=d=>(d===1?2n*b:0n)-(1n<<BigInt(k-d));
 for(let t=1;2*t<k;t++)V16+=BigInt(k)*(c(t)+c(k-t))**2n;
 if(k%2===0)V16+=BigInt(k/2)*(2n*c(k/2))**2n;
 if(8n*S!==BigInt(k)*B*B || 64n*(B*S2-S*S)!==B*B*V16)throw Error("moments");
 moments.push({k,mean:Number(S)/Number(B),var:Number(B*S2-S*S)/Number(B*B)});
}
for(let b=3n;b<=35n;b+=2n)for(let a=1n;a<b;a++)if(gcd(a,b)===1n){let w=mk(a,b), basis=app([2n,3n],w),K=F(a,b,basis)-F(a,b,app(basis,w));
 for(let l=0;l<=5;l++){let Z=1n<<BigInt(l),A=Z*a/b, alpha=Z*a-b*A, suffix=Array.from({length:l},(_,i)=>((A>>BigInt(i))&1n)?"0":"1").join(""), v=mk(alpha,b);
 for(let s of [[1n,1n],[2n,3n],[4n,5n],[5n,3n]]){let t=app(s,v),u=app(t,v),d0=F(a,b,app(s,suffix))-F(a,b,app(t,suffix)),d1=F(a,b,app(t,suffix))-F(a,b,app(u,suffix));let e=1n-(s[0]&1n),end=v.endsWith("0")?1n:0n,first=v.startsWith("0")?1n:0n,qfirst=suffix.startsWith("0")?1n:0n;
 if(d1!==K||d0!==K-b*(e-end)*(first-qfirst))throw Error("seam");
 seams++}
 }
}
console.log({checks,seams,moments})

```
