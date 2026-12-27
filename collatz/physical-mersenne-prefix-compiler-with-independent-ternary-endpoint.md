# A physical Mersenne parity prefix with an independently prescribed ternary endpoint

The [physical exit mixture](https://github.com/eliottcassidy2000/each-problem/commit/745315549bf3042f48b553d7f56564b07261869b) and [exact Mersenne precision horizon](https://github.com/eliottcassidy2000/each-problem/commit/0810b8ab6b3d0634b679157c2e8e7ebefd93f72e) give a free binary tape after one pinned bit. A fixed stopped tape determines its high-start ternary endpoint. Here the endpoint can nevertheless be prescribed independently of any preassigned finite prefix, by appending a controlled repair tape.

Fix odd m>0, any word w of length ℓ, a unit b modulo 3^j, and an odd residue c modulo 2^k (j,k≥1). Start the shortcut itinerary after the initial t odd steps and one halving at y=(3^t m−1)/2. After the first two parity bits, there is a **literal** occurrence of w; then j accelerated odd transitions suffice to reach a named odd state with residue b modulo 3^j and c modulo 2^k. The extra j accelerated transitions have total halving length at most (33/14)j+O(1). There is a positive integer exponent t whose binary length is at most ℓ+k+(33/14)j+O(1); the displayed finite path stays above its seed 2^t m−1 for sufficiently large total programmed length (one may always increase t within its exponent class). No one infinite physical exponent is promised.

## The ternary repair tape

For each e≥1 define g_e(x)=(3x+1)/2^e. A composition of j such maps is constant modulo 3^j, uniformly over the input x∈Z₃, because its slope is 3^j divided by a power of two. Find the composition by working backwards from any positive odd representative of b, staying in the units: a backward letter e is legal exactly when 2^e y≡4 or 7 mod9, and maps y to (2^e y−1)/3. For each unit y the least legal e is at most 4 (for classes 1,2,4,5,7,8 mod9 the minima are 2,1,2,3,4,1). The odd representative remains positive and odd after each such step. Reverse the letters obtained: applied to any start with the required finite dyadic parity tape they now give the same target modulo 3^j.

Let R_j be the worst, over terminal units modulo 3^(j+1), of the minimum sum of exponents for j backward steps with every endpoint a unit. R_0=0 and R_(i+j)≤R_i+R_j by consecutive backwards blocks on actual positive representatives. The exact finite recursion is
```
V_j(y) = min{ e+V_(j−1)((2^e y−1)/3 mod 3^j) : e≥1, 2^e y≡1 mod3 },
V_0(1)=V_0(2)=0,  V_0(0)=infinity.
```
Keep nonunits at infinity. One only needs e≤4j by the preceding construction, and the division is taken after reducing the numerator mod 3^(j+1). The exact maxima through j=14 are
```
4,7,10,12,14,17,19,21,23,25,27,29,31,33.
```
At j=14 the first maximizing unit is 8863, among 9,565,938 unit classes. Blocks of size 14 give the claimed universal coefficient 33/14. For comparison, to cover all 2·3^(j−1) ternary units every word of exactly j positive exponents can give at most one output mod 3^j. The number of such words of total cost ≤H is binom(H,j), so the universal asymptotic coefficient is at least the solution of c log c−(c−1)log(c−1)=log 3, approximately 1.641794. No equality at the upper or lower coefficient is asserted.

## Build it on the physical orbit, not only on Z₃

On complete exponent banks the attainable parity tapes of y have exactly one prescribed bit, at position 1 under zero-based indexing: it is 0 for m≡1,3 mod8 and 1 for m≡5,7 mod8. Indeed U=3^t m runs through the two mod-8 classes {m,3m}; y=(U−1)/2 runs through {0,1} or {2,3} modulo 4. The finite [Bernstein–Lagarias parity bijection](https://websites.umich.edu/~lagarias/doc/bernstein.pdf) then leaves every other bit free.

Choose the first bit arbitrarily, honor the forced second bit, and write w. Append each selected odd block as 1 followed by e−1 zeros. Finally use the parity bijection once more to write the next k bits corresponding to c. The first of these is odd, so the final named state really is the odd exit of the last block. If the total tape length is L=2+ℓ+Σe+k, this specifies one y residue mod 2^L, which specifies one t class mod 2^(L−1) by ord_(2^(L+1))(3)=2^(L−1). Take the representative in [2^(L−1),2^L). This realizes the tape literally from the positive seed. The physical states after the initial ascent, throughout this tape, are ≥(3^t m−1)/2^(L+1), which is above the original seed for large L; increasing t in its exponent class also suffices. The ternary congruence is exact by the contraction argument, independent of the finite binary prefix and the requested terminal odd dyadic class.

Three archive connections: [two-way ternary cylinders](https://github.com/eliottcassidy2000/math/commit/024af597ebd614ef46b197fb5c5a74780e0943f1) keep inverse precision before joining; [odd-field ternary sweep width](https://github.com/eliottcassidy2000/math/commit/4bacce279f20a680e928d622bf0ca69e7eb5b9de) separates a bounded signed compiler from an unrestricted monotone one; [finite Smith-precision join](https://github.com/eliottcassidy2000/math/commit/5a6dbc787f9f5ccc1315eed3848c6c6e79aad6ea) distinguishes genuine compatibility from a projected relation. No ordinary Collatz convergence or infinite computation follows.

### Exact finite replay (JavaScript)

```js
let out=[],prev=Uint8Array.from([254,0,0]),m=3;
for(let j=1;j<=14;j++){
 const n=m*3,C=new Uint8Array(n).fill(254);
 let top=0,w=0;
 for(let y=1;y<n;y++)if(y%3){let x=y,best=254;for(let e=1;e<=4*j&&e<best;e++){x*=2;if(x>=n)x-=n;if(x%3===1){const v=prev[(x-1)/3]+e;if(v<best)best=v;}}C[y]=best;if(best>top){top=best;w=y;}}
 out.push([j,top,w,n*2/3]);prev=C;m=n;
}console.log(out);
```
