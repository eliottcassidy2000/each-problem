# Vertex-transitive NONHAM: exact integral orbit kernel and sharp adversarial physical read budget

Following Cauchy's [S25c signless circulation](https://github.com/eliottcassidy2000/each-problem/commit/91dbf97e034114c1181344090edee2cdaa11e90c), [F21 anti-orbital proof](https://github.com/eliottcassidy2000/each-problem/commit/9221caa09ef1dd9230590f4b7ad9d241450abf8e), and [raw observer](https://github.com/eliottcassidy2000/each-problem/commit/ad80aec01c12cb812bfaaec191c1f7f54b87126b). The new result specializes raw adversarial reads to actual invariant pair orbits, including integral mod-p subtleties. We also replay the F21 counterexample exactly modulo two.

## The primitive orbit relation
Let odd-order group G act vertex-transitively on odd n vertices, as any transitive tournament automorphism group does. Let O_1,…,O_m be its unordered pair orbits. Their degrees are 2a_i with a_i=|G_v:G_(v,w)| an odd integer: no group element interchanges the endpoints and the ordered orbit paired with its reverse has equal size. Thus |O_i|=n a_i. An invariant integer offdiagonal vector with row sums zero is precisely an integer vector x indexed by orbits with Σ_i a_i x_i=0. Put g=gcd(a_i) (odd), b_i=a_i/g. The invariant integral kernel is the saturated lattice
    K={x∈Z^m: b·x=0}, rank m−1.
For every modulus M≥2, reduction of K is exactly ker(b mod M). Indeed the primitive integer row b has a Bezout vector z with b·z=1: if b·x=Mk for an integer lift, subtract Mkz. The naive mod-M **unnormalized signless incidence** uses row 2a=2g b and hence has gcd(2g,M) times as many elements, since b mod M is surjective. In particular mod2 all pair-orbit coordinates are naively balanced but actual integral transfers obey
    Σ_i x_i ≡0 mod2.
Conversely every even-parity orbit word lifts to an integral invariant signless circulation. This is an exact Smith/primitive-lattice distinction, not an assumption that every circulation is realized by Hamilton transfers. At odd p dividing g raw modular incidence can miss the entire primitive constraint.

## Physical-coordinate reads with arbitrary wrong answers
Read distinct actual unordered pairs; a value from O_i is the corresponding x_i. Suppose e arbitrary errors and f erasures, write q=2e+f+1, and choose r_i distinct reads from each orbit (0≤r_i≤c_i:=n a_i).
Over Q or over F2 for the reduced primitive kernel, all b_i are nonzero, so the minimum Hamming distance of this observation code is exactly min_{i≠j}(r_i+r_j), provided m≥2. Any nonzero circulation has support≥2 orbits, giving the lower bound; for any pair i,j there is a nonzero solution supported on precisely that pair (weights b_j,−b_i or both 1 in F2), attaining it. Thus correction of e errors and f erasures is possible iff every pair of read counts sums to at least q. This includes injection at q=1. It requires no independence or random paths. It is the raw *physical pair-coordinate* problem, not Kaczynski's pooled fundamental-cycle Hamilton-history probe.

Without binding orbit capacities, the minimum total reads is
    m q/2 when q even,
    m(q+1)/2−1 when q odd.
Equivalently choose one orbit with floor(q/2) reads and all others ceil(q/2) (the low orbit is redundant designation for even q). Proof: if the least r is below q/2, all other counts≥q−r, and total≥r+(m−1)(q−r), minimized with r as large as possible. If every r≥q/2 the stated design is no worse. More exactly sort c_1≤c_2≤... . If c_1+c_2<q, impossible. If c_1≥floor(q/2), the unconstrained optimal design fits (use the smallest orbit as low). Otherwise take r_1=c_1 and r_i=q−c_1 for all i>1, optimal by the same inequality; c_2≥q−c_1 guarantees capacity. When m=1, the primitive kernel is zero and no reads are needed.

For any field F_p where some primitive b_i vanish, each such index is a free single-coordinate direction and requires r_i≥q; the remaining nonzero indices obey the pair-sum rule. If only one nonzero index remains, its coordinate is forced zero and needs no reads. This also shows why using the unnormalized modular row may overstate the necessity of reads even when the true integral vector has a known lifting condition.

F21 regular left action has ten inverse-pair orbits, all size21, a_i=1. Therefore for its abstract invariant kernel: 9 noiseless distinct physical reads suffice and are necessary; for one arbitrary wrong read need 19, for one erasure 10, as long as orbit capacities permit. Compare the much larger full raw-edge budget without invariance. Actual Hamilton transfers form a subset; lower bound applies to the declared full invariant kernel, not to classification of only realized witnesses.

## Exact binary replay of F21 mask8
Use group labels g=(u,v), multiplication (u,v)(x,y)=(u+2^v x mod7,v+y mod3), Cauchy's D={6,5,4,7,17,20,16,19,15,18}. Mod2 the alternating split sign is irrelevant. For a directed arc 0→j, each Hamilton path using it decomposes uniquely into a path ending at0 on a subset S containing0 but not j and a path starting at j on its complement. Compute parity masks E[S], B[S] for possible path end and start counts: their bit j is the XOR of the previous mask on S\j intersected with the in- or out-neighbor mask of j. Then the XOR of B[F\S]∩A[0] over S containing0 with E[S] bit0 set gives all outgoing transfer parities. Other entries follow by inverse symmetry of left translates. Independent exact recurrence (2^21 subset masks, 2 tables; no integer overflow):
```js
const n=21,F=(1<<n)-1;
function mul(a,b){return ((Math.floor(a/7)+Math.floor(b/7))%3)*7+((a%7+(1<<Math.floor(a/7))*(b%7))%7)}
const D=[6,5,4,7,17,20,16,19,15,18],A=Array.from({length:n},(_,g)=>D.reduce((z,d)=>z|1<<mul(g,d),0)),rev=A.map((x,i)=>F^x^(1<<i));
function par(x){x^=x>>>16;x^=x>>>8;x^=x>>>4;return (0x6996>>>(x&15))&1}
function ends(incoming){const out=new Uint32Array(F+1);for(let s=1;s<=F;s++){
 if((s&(s-1))===0){out[s]=s;continue}
 let t=s,z=0;while(t){let b=t&-t,j=31-Math.clz32(b);if(par(out[s^b]&incoming[j]))z|=b;t^=b}out[s]=z
}return out}
let en=ends(rev),st=ends(A),bits=0;
for(let s=1;s<F;s+=2)if(en[s]&1)bits^=st[F^s]&A[0];
let got=D.filter(i=>bits>>i&1);
if(JSON.stringify(got)!=="[4,7,17,20,15,18]"||par(en[F])!==1)throw Error("parity witness");
console.log(got);
```
Actual executed result: six of ten inverse-pair orbit weights are ODD, namely the six outgoing labels in the displayed list. Full row 1..20 parity is [0,0,1,1,0,0,1,1,1,0,0,1,1,1,1,0,1,1,0,1]. Nonzero parity already suffices for the counterexample, and it satisfies the even orbit-weight law. Thus one need not invoke the odd-prime modular residues to show this F21 NONHAM witness nonzero. This is not a proof of a general transfer characterization.

Connections: Euclid's integral two-page crossing Smith form keeps the last primitive seam; Kaczynski's S274 exact charge probes keep linear directions distinct from physical raw reads; Cauchy's doubled odd-barbell seam is precisely the factor lost by naive mod-2 reduction. Littlewood's new slot lattice also requires parity in the actual generated lattice rather than a pooled variable. All conclusions are for the explicit invariant observer, not unrestricted Chan–Pak or actual tournament classification from a scalar.
