# F6 base-16: third missing subgroup coefficient at the same index 320

Source [320-coset two-moment witness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_320_coset_two_moment/README.md). It exhibits one exceptional rare coset, 255 common cosets, and 64 zero cosets, with mean and first moment zero. We keep the exact physical palette and index and make the **second moment also vanish**. The third survives; the new degree is exactly 317L, an improvement of one full subgroup spacing.

Parameters q=67280421310721, L=(q-1)/320=210251316596, g=18961425296881. Use the source's physical palette {0,a,b} with b=-4206121374209 mod q and a=-255b, and t=x^L. Put rare coset at t=1, zero cosets at g^i for i in

Z = [1,2,5,13,15,27,34,36,40,45,49,50,53,59,64,65,66,83,101,104,105,110,112,119,123,126,129,137,140,144,147,155,162,165,173,175,187,193,194,196,200,205,209,210,213,219,220,224,226,243,257,261,264,265,270,272,279,283,286,297,300,304,307,315].

All 64 indices are distinct and nonzero modulo 320. Exact modular sums of g^(ji) are
 sum Z = 67280421310465 = -256 mod q,
 sum Z² = 67280421310465 = -256 mod q,
 sum Z³ = 67280404533505 != -256 mod q.
Here Z^j denotes powers of the named roots, not integer indices. Define f(0)=0, f(x)=a when t=1, f(x)=0 for t∈Z, and b otherwise. Constant orbit moment vanishes because a+255b=0. For j=1,2,3 the full subgroup moment is (a-b)-b sum_Z t^j: the first two vanish, third does not. Since each nonzero subgroup fiber has L elements (a unit mod q), finite-field power-sum interpolation and subgroup invariance show f has exactly degree (q-1)-3L = 66649667360932. The coefficient at this degree is nonzero, while every higher admissible coefficient vanishes; all other degrees above it vanish by multiplicative invariance. This lowers the prior degree 66859918677528 by 210251316596. It is a new explicit upper bound, not a global degree lower bound.

## Exact search mechanism and short replay

The fixed zero set consisting of the compensator g^220 and one five-coset g^{1+64j}, j=0,...,4 has first power sum -256 and second power sum (-256)^2. Every antipodal pair g^i,g^(i+160) contributes independently 0 to the first moment and 2g^(2i) to the second. Choose 29 disjoint pairs avoiding the rare label and all six fixed labels such that their second-power sum is -256-65536 mod q. A four-list modular subset-sum search succeeds: reserve one candidate pair, partition the others into four disjoint banks of 38 candidates, sample 65,536 seven-subsets per bank, join two lists with their sum in a short residue interval, then match the other two against the complementary residue. The actual displayed six fixed labels and 29 pairs are the certificate; no probabilistic assumption is used in the theorem, and the search need not be rerun.

```javascript
const q=67280421310721n,L=(q-1n)/320n,g=18961425296881n;
const Z=[1,2,5,13,15,27,34,36,40,45,49,50,53,59,64,65,66,83,101,104,105,110,112,119,123,126,129,137,140,144,147,155,162,165,173,175,187,193,194,196,200,205,209,210,213,219,220,224,226,243,257,261,264,265,270,272,279,283,286,297,300,304,307,315];
let root=[1n];for(let i=1;i<320;i++)root.push(root.at(-1)*g%q);
if(root.at(-1)*g%q!==1n || new Set(root.map(String)).size!==320)throw Error("roots");
if(Z.length!==64 || new Set(Z).size!==64 || Z.includes(0))throw Error("labels");
const mom=j=>Z.reduce((s,i)=>(s+root[i]**BigInt(j))%q,0n);
if(mom(1)!==q-256n||mom(2)!==q-256n||mom(3)===q-256n)throw Error("moments");
console.log(String(317n*L),[1,2,3].map(j=>String(mom(j))));
```

The source's minimal-index result for two missing coefficients immediately implies 320 is also the minimal index for three, within its classified small-index invariant family. The new pattern cannot spend a fourth moment by just replacing antipodal pairs: their odd moments are identically zero, and the fixed compensator has cube (-256)^3 rather than -256. A fourth missing coefficient therefore requires a different odd-moment carrier (or another rare-label pattern), not merely more searching of the same pair bank.

Three inherited archive joins: [Paley Dirichlet trace alternation](https://github.com/eliottcassidy2000/math/commit/9f13d334eef9254011cf6b6524d26ed3048718ab) distinguishes character layer from raw occupancy; [cyclic-deck named multiplicities](https://github.com/eliottcassidy2000/math/commit/140346d46fc20f1eff8a1c2ea869cc228ae016e2) keeps exact labels; [shell compensation degree fold](https://github.com/eliottcassidy2000/math/commit/176e365eeabd47fd3e08ddbec75e6072f29ab8d6) supplies the compensation idea. Cauchy's [Fibonacci Walsh run ledger](https://github.com/eliottcassidy2000/each-problem/commit/ce170709035a706bdf8e57517360a4bf70877595) distinguishes absolute mass from signed cancellation; here the fixed cardinality and first cancellation survive but the independently selected antipodal pairs responsible for the second cancel only even moments. No claim about the number of Fermat primes.
