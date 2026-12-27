# Two endpoint spectrum of the binary near-transitive selector

2026-12-27, transfer 441. Source [S233 constructive endpoint universality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session233_composition_20261109/endpoint/PROOF.md). S233 fixes both extreme incoming marks to zero; allowing them gives a complete two-ended binary read of this physical selector, not general simultaneous endpoint universality.

Let B_n be the reversed-extreme transitive tournament of order n=m+2, m>=2. Its Hamilton count h=2^m+1 and terminal vector (1,1,2,...,2^(m−1),1) are inherited. Its converse is obtained by reversing the vertex order, so its initial vector is the reverse. Add a marked vertex x with incoming mask on interior vertices coded by integer z∈[0,2^m−1] in increasing weight order, and let t∈{0,1,2} denote the number of the two extreme vertices that beat x. Write rev_m for reversal of m binary digits.

**Exact two-ended formula.**
```
(e_U(x),s_U(x))=(z+t, 2^m+1−rev_m(z)−t).
```
The input mask must be nonempty and proper (equivalently 1<=z+t<=2^m). This makes U strong, and its root stabilizer trivial as in S233. Proof: deleting final x gives a Hamilton path of B ending at an incoming neighbor; deleting initial x gives one starting at an outgoing neighbor. Sum their respective vector coordinates. Both exterior marks contribute unit to each vector.

For fixed e=N with 1<=N<=2^m, let t range over 0,1,2 such that z=N−t lies in the above range. Then there are four named masks for 2<=N<=2^m−1, and three at N=1 or N=2^m. The two t=1 extremes give identical ordered pair. For m>=4 the valid t choices always give different s, so there are three distinct s (two at ends). For m=2 likewise. For m=3 the t=0,2 choices collide exactly at N=2,3,6,7.

Proof of the distinctness: adjacent t collision requires rev_m(j)−rev_m(j−1)=1. If j−1 has k trailing ones, this increment is 3*2^(m−1−k)−2^m, never 1 for m>=2: the first power exponent positive gives even, and exponent zero gives 3−2^m<=−1. Collision between t=0 and2 instead requires rev_m(j)−rev_m(j−2)=2. Both numbers have same low bit, reduce to the increment of rev_(m−1)(floor(j/2)). If the power exponent in this smaller increment is >=2, it is divisible by4 (except when m−1=1, where no such exponent occurs); if exponent zero, the increment is odd. The only possibility is exponent1 and 6−2^(m−1)=2, so m=3, floor(j/2) odd. It yields exactly those four valid N values. This proves the assertions.

## Exact endpoint balance counts

The marked apex has equally many Hamilton paths starting and ending there iff
```
z+rev_m(z) = 2^m+1−2t.
```
For t=1 the RHS consists of all ones. Ordinary binary addition forces no carries from the low bit upward, so all opposite digit pairs are complementary. This is possible iff m even, and then there are exactly 2^(m/2) interior words and two choices of which extreme vertex beats x. All these balanced states also have equally many incoming/outgoing arcs at x (each has m/2+1 in-neighbors).

For t=0, the RHS is 2^m+1, so the two extreme interior digits are opposite and contribute 2^(m−1)+1. Removing them and dividing remaining sum by 2 gives w+rev_(m−2)(w)=2^(m−2). For remaining length k>=2 the first and last bits are equal (sum even); if both zero, interior sum is at most 2^(k−1)−2 after dividing by2, too small for 2^(k−1); if both one, their contribution alone exceeds 2^k. For k=0 impossible; k=1 unique w=1. Therefore exactly two interior words at m=3, and otherwise none. For t=2 take bitwise complement of the t=0 words. In particular this selector gives no equal entry/exit counts at odd m>=5, though the later graph order has no general such restriction.

These are labeled-mask counts, not claims about unlabelled graph classes, and equal endpoint counts are not self-converseness or a global scalar equality.

Replay:
```js
function rev(x,m){let y=0;for(let i=0;i<m;i++){y=2*y+(x&1);x>>=1}return y}
let checks=0;for(let m=2;m<=18;m++){let M=2**m,c=[0,0,0];for(let e=1;e<=M;e++){let map=new Map(),masks=0;for(let t=0;t<3;t++){let z=e-t;if(z<0||z>=M)continue;let s=M+1-rev(z,m)-t;map.set(t,s);masks+=t===1?2:1;if(s===e)c[t]++}
if(masks!==(e===1||e===M?3:4))throw Error("masks");
let diff=map.size-new Set(map.values()).size;
if(diff!==(m===3&&[2,3,6,7].includes(e)?1:0))throw Error("read collision");checks++}
let expected=m%2===0?[0,2**(m/2),0]:m===3?[2,0,2]:[0,0,0];if(c.join()!==expected.join())throw Error("balance")}
console.log({checks})
```
The loop checks 524284 positive endpoint fibers, exact bit arithmetic.

Archive lenses: [chord palindrome balanced rounding](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/chord-palindrome-balanced-sharp-rounding-distance.md) separates the carry pivot from its unaltered prefix; [middle-address arc reversal](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-3636-lrc-arc-reversal-and-middle-address-quotient-intertwiner.md) distinguishes directed arc pair from endpoint total; [reflected Collatz two-table parity transport](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/collatz-two-table-overlap-reflected-parity-transport.md) keeps two signed parity addresses. The peer [Paley two-design balance](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/session35_dimensions_dualities_20261023/recursions/PALEY-TWO-DESIGN-BALANCE.md) makes a different palindrome read physical: here the complementary palindrome follows from two endpoint binary weights and actual marks. No Chan–Pak completeness.
