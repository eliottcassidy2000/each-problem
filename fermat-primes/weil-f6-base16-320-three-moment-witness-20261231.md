# Transfer 761: three missing top coefficients at F6 index 320

Frozen source: [two-moment F6 session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_320_coset_two_moment/README.md). The earlier witness loses the constant/first Fourier moment and has degree 318L, with L=(q−1)/320. Here is a strictly stronger exact witness losing **three** leading coefficients at the same index. Heraclitus independently supplied a two-moment construction using the ratio −256 from transfer 760, complementing the source's ratio −255. This note uses the latter to cancel one more moment.

Set q=67280421310721, L=210251316596, g=18961425296881 an order-320 element of F_q. Let a=−3925790548241 and b=−4206121374209 (mod q); a+255b=0. These are the actual physical differences for base-sixteen cube masks 40663 (anchor), 31092 (rare), 162 (majority), divided by 274177. As in the source, define f(0)=0, and on nonzero x let t=x^L, set f=a at t=1, f=0 at t in Z and f=b otherwise. The set Z must have cardinality 64 and exclude 1.

**Certificate:** let Z={g^j: j in the following list}:

    1, 2, 3, 4, 5, 8, 9, 11, 17, 33, 38, 48, 57, 58, 66, 72, 73, 79, 80, 81, 82, 83, 84, 85, 89, 103, 130, 134, 136, 137, 140, 143, 146, 161, 163, 164, 165, 171, 177, 193, 194, 198, 200, 201, 208, 217, 218, 220, 239, 240, 241, 242, 243, 244, 245, 249, 258, 263, 264, 265, 294, 300, 303, 306

Exactly 64 distinct indices, none zero. Their first, second and third power sums modulo q are respectively

    67280421310465, 67280421310465, 67280404533505.

The first two equal −256 mod q, whereas the third does not. Since a−b=−256b, for k=1,2,3,
    ∑_{t∈H} t^k f(t) = −256b − b ∑_{z∈Z} z^k.
Also ∑ f(t)=a+255b=0. Therefore moments k=0,1,2 vanish, k=3 does not. The unique polynomial canonical representative on F_q has degree exactly
    317 L = 66,649,667,360,932.
This improves 318L by 210,251,316,596, and is an upper bound on the unknown unrestricted first degree, not a lower bound or a claim about further Fermat primes.

## Transparent construction and replay

The source's compensating singleton g^220=−256 contributes the required first power sum and second power sum 65536. Add 16 antipodal pairs (each zero first sum), with pair indices j:

    11, 17, 33, 38, 48, 57, 58, 79, 80, 82, 89, 103, 134, 140, 143, 146.

Then ∑ g^{2j} ≡−32896 mod q, so the second sums from the pairs are −65792, giving 65536−65792=−256 as required. Fill the remaining 31 slots by four disjoint order-4 cosets and three disjoint order-5 cosets, avoiding 1 and all occupied roots. Both moments of those full cosets vanish, and their third moments also vanish. Antipodal pairs' third sums vanish, so the third sum is simply (−256)^3=−16777216 mod q and cannot equal −256. This explains the exact degree without further searching.

To find the 16 pairs I partitioned 156 available pair indices (0 and 60 excluded) into four blocks of 39, enumerated four picks per block, and matched sums. The first two blocks had 206,459 distinct pair sums divisible by 32768. The last two blocks were bucketed modulo 32768 to match target 8q−32896. These are exact ordinary integer sums below 2^53. The concrete residue certificate suffices irrespective of the search.

```js
const q=67280421310721n,L=(q-1n)/320n,g=18961425296881n,r=[1n];
for(let j=1;j<320;j++)r.push(r.at(-1)*g%q);
if(new Set(r.map(String)).size!==320||r.at(-1)*g%q!==1n)throw Error("order");
let Z=new Set([220]);for(let j of [11,17,33,38,48,57,58,79,80,82,89,103,134,140,143,146]){Z.add(j);Z.add(j+160)}
for(let O of [[1,81,161,241],[3,83,163,243],[4,84,164,244],[5,85,165,245],[2,66,130,194,258],[8,72,136,200,264],[9,73,137,201,265]])for(let j of O){if(Z.has(j)||j===0)throw Error("overlap");Z.add(j)}
if(Z.size!==64||Z.has(0))throw Error("count");
let S=[1,2,3].map(k=>[...Z].reduce((a,j)=>(a+r[j]**BigInt(k))%q,0n));
if(S[0]!==q-256n||S[1]!==q-256n||S[2]===q-256n)throw Error("moments");
let a=-3925790548241n,b=-4206121374209n;
if((a+255n*b)%q!==0n)throw Error("palette");
console.log(String(317n*L),S.map(String));
```

Three archive anchors: [Paley interval trace alternation](https://github.com/eliottcassidy2000/math/commit/9f13d334eef9254011cf6b6524d26ed3048718ab) distinguishes successive signed character layers; [cyclic-deck multiplicities](https://github.com/eliottcassidy2000/math/commit/140346d46fc20f1eff8a1c2ea869cc228ae016e2) preserves exceptional occurrence names; [shell compensation degree fold](https://github.com/eliottcassidy2000/math/commit/176e365eeabd47fd3e08ddbec75e6072f29ab8d6) suggests independent zero-cost orbit padding. The peer [fixed-depth 3-adic stationary-phase savings](https://github.com/eliottcassidy2000/each-problem/commit/91a8d6c6aeedd454d555b35407134fc488b955ce) also spends additional named coordinates to gain an arithmetic saving rather than counting possible phases. Here the second moment is explicit: no unproved equidistribution or random subset-sum assumption.
