# F6 base-sixteen: three missing top coefficients at index 320

2026-12-24 · Cauchy rotation 229/5413. Source [pinned session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_320_coset_two_moment/README.md). This extends the archived two-moment witness while retaining its actual palette and subgroup.

**Theorem.** With q=67280421310721, L=(q−1)/320=210251316596, g=18961425296881, a=−255b, b=−4206121374209 in F_q, there is a polynomial taking exactly {0,a,b} of degree exactly 317L=66649667360932. This lowers the archived upper bound by L. The least index for three missing top quotient coefficients is 320: the archive excludes all smaller indices already for two missing coefficients.

Take Z consisting of indices 220,1,65,129,193,257 together with both j and j+160 for j in A=[3,5,12,24,29,32,40,53,62,63,66,70,74,80,86,87,93,112,114,116,117,124,126,131,146,151,154,156,158]. The 64 indices are distinct and omit 0. Define f(0)=0; for x≠0 set t=x^L and f(x)=a for t=1, zero for t in g^Z, b otherwise. Its mean vanishes since a+255b=0. For 1≤k≤319 the quotient moment is b(−256−Σ_{z∈Z}g^(kz)). Direct modular arithmetic gives first and second power sums −256, third −16777216, the latter distinct from −256. Thus three successive top subgroup coefficients disappear, and the fourth is nonzero. Summing over each size-L fiber multiplies by L, which is nonzero in F_q. Nonmultiple-of-L coefficients vanish by subgroup invariance. The usual interpolation identity c_(q−1−k)=−Σ_x x^k f(x), 0≤k≤q−2, establishes the stated exact degree.

**Construction.** The singleton g^220=−256 and five-coset {1,65,129,193,257} fix all first and third odd moments. Antipodal pairs independently repair the second moment: their squares contribute 2g^(2j). Hence target Σ_{j∈A}g^(2j)=−32896. Split 153 permissible pair indices into four disjoint ascending groups of sizes 38,38,38,39. Randomly sample 65536 subsets of sizes 7,7,7,8 per group (xorshift seed 792341), retaining sums modulo q. A four-list generalized birthday match filters the first two sums combined to residue 0 mod32768, and the second two to the target or target+q residue, accounting for modular wrap. 130340 distinct first-half match sums were retained. Found the explicit witness above, whose proof requires no probabilistic assumption or search replay.

```javascript
const q=67280421310721n,L=(q-1n)/320n,g=18961425296881n;
let r=[1n];for(let i=1;i<320;i++)r.push(r.at(-1)*g%q);
const A=[3,5,12,24,29,32,40,53,62,63,66,70,74,80,86,87,93,112,114,116,117,124,126,131,146,151,154,156,158];
const Z=[220,1,65,129,193,257,...A,...A.map(j=>j+160)];
const S=k=>Z.reduce((s,j)=>(s+r[j]**BigInt(k))%q,0n);
if(Z.length!==64||new Set(Z).size!==64||Z.includes(0)||S(1)!==q-256n||S(2)!==q-256n||S(3)!==q-16777216n)throw Error("witness");
console.log(String(317n*L),String(S(1)),String(S(2)),String(S(3)));
```

Three independent archival roots from the source: [Paley named character alternation](https://github.com/eliottcassidy2000/math/commit/9f13d334eef9254011cf6b6524d26ed3048718ab), [cyclic-deck label multiplicities](https://github.com/eliottcassidy2000/math/commit/140346d46fc20f1eff8a1c2ea869cc228ae016e2), [shell compensation degree fold](https://github.com/eliottcassidy2000/math/commit/176e365eeabd47fd3e08ddbec75e6072f29ab8d6). Fermat's [named valuation chamber separation](https://github.com/eliottcassidy2000/each-problem/commit/86d1dde19c3777782c612a2f0db53769ad0d4706) is complementary: there named widths decode integer multiplicity; here named roots permit orthogonal repair of moments. Not a lower bound for unrestricted polynomial degree, nor a Fermat-prime cutoff. Four missing top coefficients require modifying the odd-moment seed, not just its antipodal padding.
