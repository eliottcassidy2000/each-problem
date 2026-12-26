# Plasma L20 all-depth sharp first-crossing cutoff and two-state high-part rule

2026-12-26. **Proved using inherited explicit logarithmic-form input**, with independent exact 64-row finite check and rational bridge replay. No all-integer first-crossing or convergence claim.

Read the [full L20 proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/L20_dk_exactly_regular/_proof.md), especially collapsed per-class threshold M_c. Contiguous lemma-index lines 35–39 (L19–L22, L24) read. L20 asserts the high-part threshold M_c≤1 only at even horizons 2..18. A stronger all-order transfer already follows from the October [BC1/BC2 coarse valuation-cylinder bound](https://github.com/eliottcassidy2000/math/blob/df79dc2b4c0198b356296047d1e57bbc8cbfa41e/05-knowledge/results/collatz_boundary_compiler_20261004.md). Refining to *first* crossings improves that bound from 1121/3328 to 1/4, with a second sharp threshold of 23/160.

## Theorem
For a shortcut parity word of first coefficient dip at time j, write a for the odd count, P=3^a, Q=2^j, B for carry so that T^j(n)=(Pn+B)/Q on its congruence class. Then
    B/[Q(Q−P)] ≤ 1/4,
with equality exactly at word 10. For a≥2, the exact maximum is instead 23/160, attained precisely at word 11010. In particular, any positive n with first coefficient dip at j descends at that very step if n>Q/4 (or n>(23/160)Q for a≥2). At every horizon k≥1, in the L20 exact DFA, each class with any dip level has M_c∈{0,1}. This does not say M_c=0 in every class.

## Proof, finite part
If initial bit is even, the first crossing is j=1 with B=0. Otherwise a≥1, final bit even, and j=bit_length(3^a), because it is the first power-of-two denominator exceeding the current multiplier. Every earlier prefix's odd count strictly exceeds i log_3 2 (for i≥1). To maximize B at fixed a,j, move each odd step as late as allowed: the maximal-carry word has prefix counts floor(i log_3 2)+1 for i<j and a at j. This is exactly the unique staircase in [Shannon's first-crossing carry and area identity](https://github.com/eliottcassidy2000/math/blob/df79dc2b4c0198b356296047d1e57bbc8cbfa41e/05-knowledge/results/shannon_collatz_first_crossing_exact_carry_and_convergents_20261212.md). The carry is Σ 3^(a−ℓ)2^(i_ℓ), strictly increasing with each odd position. Thus the staircase gives the true maximum among words with that a.

The code below checks all a=1..64 by integer arithmetic. At the first maximum B=1,Q=4,P=3; at the runner-up B=23,Q=32,P=27. All other rows with a≥2 are strictly smaller than 23/160. Strict monotonicity in odd positions gives uniqueness of the maximizing word at each equality.

## All larger odd counts: inherited BC1 bridge
Write the shortcut word as a sequence of a positive binary-division lengths: group each odd step and all subsequent even steps up to the next odd step (including all remaining even steps at the terminal block). The last block may be truncated before the next odd endpoint. This still gives positive valuation lengths and precisely the same P,Q,B as BC1; it does not require the final value to be odd. Therefore BC1's uniform bound for a≥65 applies to our subset. Explicitly, the source proves
    B/[Q(Q−P)] < 2^(−a)/(Q/P−1).
With α=log₂3 and coprime p/q=9115015689657667/5750934602875680, |α−p/q|<1/q² and 2^43<q<2^53. For 65≤a≤2^42, j=ceil(aα) gives j−aα>1/(2q), hence Q/P−1>2^(−55). The ratio is <2^(55−a)≤1/1024. The code independently certifies these rational/log bounds using a scaled integer series. For a≥2^42, the inherited Matveev estimate from [the original paper](https://doi.org/10.1070/IM2000v064n06ABEH000314), as explicitly applied in BC1, gives Q/P−1>exp[−10^10(1+log(2a))]>2^(−a/2). The last inequality follows at J=2^42 from 44·10^10<J/4 and thereafter from monotonic derivative; BC1's constants are used as stated, no independent audit of Matveev. Thus all a≥65 have ratio smaller than the runner-up. No need to extrapolate the finite table.

Every class mod 2^k with a dip has a first crossing j≤k and threshold N_p≤floor(2^j/4)+1≤2^k. Consequently its collapsed threshold N_c≤2^k, which proves M_c∈{0,1} including the residue-zero convention. The terminal comparator uses only the two high-part thresholds 0 and 1; the trie and its short canonical inputs still require real orbit information. An initial exception can only lie in the first marked dyadic period, and in fact below Q/4 at that row. The class 1 at word 10 is tight. No claim that the bound forces every least positive representative above the threshold.

## Replay
```js
let P=1n,Q=1n,B=0n,a=0,w="",rows=[];while(a<=64){const N=2n*Q;if(N>P){if(a>0){rows.push({a,j:w.length+1,word:w+"0",B,Q:N,d:N-P});if(a===1){if(B*4n!==N*(N-P)||w+"0"!=="10")throw Error("first")}else{if(B*160n>23n*N*(N-P))throw Error("runner up");if(B*160n===23n*N*(N-P)&&w+"0"!=="11010")throw Error("equality")}}B=3n*B+Q;P*=3n;a++;w+="1";}else w+="0";Q=N}if(rows.length!==64||rows.filter(x=>x.B*160n===23n*x.Q*x.d).length!==1)throw Error("count");console.log(rows.length);
const scale=1n<<256n;function logBounds(b,M=100){let lo=0n;for(let k=0;k<M;k++){let z=BigInt(2*k+1);lo+=2n*scale/(z*b**z)}let z=BigInt(2*M+1),num=2n*scale*b*b,den=z*b**z*(b*b-1n);return [lo,lo+BigInt(M)+((num+den-1n)/den)]}
const [l2,u2]=logBounds(3n),[l3,u3]=logBounds(2n);const p=9115015689657667n,q=5750934602875680n;
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
if(gcd(p,q)!==1n||!(q>2n**43n&&q<2n**53n)||l3*q*q<=(p*q-1n)*u2||u3*q*q>=(p*q+1n)*l2)throw Error("approx");
const C=10000000000n,J=2n**42n;if(44n*C>=J/4n||J<=4n*C)throw Error("Matveev bridge");

console.log("exact log bridge verified");
```

Three archive lenses: [BC1 coarse cylinder compiler](https://github.com/eliottcassidy2000/math/blob/df79dc2b4c0198b356296047d1e57bbc8cbfa41e/05-knowledge/results/collatz_boundary_compiler_20261004.md) supplies an all-contracting-word bound even for a truncated last valuation; [ordered affine survivor cones](https://github.com/eliottcassidy2000/math/blob/df79dc2b4c0198b356296047d1e57bbc8cbfa41e/05-knowledge/results/collatz_affine_height_survivor_cones_20261209/README.md) separate bounded least positive representatives from infinite dyadic branches; Shannon's [extremal first-crossing area](https://github.com/eliottcassidy2000/math/blob/df79dc2b4c0198b356296047d1e57bbc8cbfa41e/05-knowledge/results/shannon_collatz_first_crossing_exact_carry_and_convergents_20261212.md) selects the literal staircase, allowing the sharp new 1/4 and 23/160 constants. This is a threshold/comparator theorem, not a proof that a dip occurs.
