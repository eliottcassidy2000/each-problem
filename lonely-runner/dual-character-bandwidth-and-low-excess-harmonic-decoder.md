# A short dual character for local rules, and exact near-minimum defect decoding

Source: the [prime harmonic gate](https://github.com/eliottcassidy2000/each-problem/commit/2ec03add3c615cd1d636c71d7282d8497550a74f). Work separately on each orbit. Use additive notation for the group acting on that orbit. For μ=4 in the source the orbit has three-site tests {x,x+b,x+c} for the two generator labels 2,3 modulo sign. We count occupancy sets hitting every test. Keep all named forced labels and multiplicity weights; do not identify distinct rotations when computing physical totals.

## No logarithm is needed in the width

Let G be a finite abelian group of order N>1 with d fixed generators a_i. Put K=ceil(N^(1/d))−1. View its N distinct characters as points in [0,1)^d through their phases on the generators. They are distinct because the generators span. Split the cube into K^d<N congruent half-open boxes. A quotient of two characters in the same box gives a nontrivial character χ with phases less than 1/K in absolute value modulo one at every generator.

Put m=|im χ|, s=N/m. Identify the image with Z/m so the generator shifts all have circular size ≤b<m/K for an integer b≥1 (the maximum actual shift). Sweep the m fibers in cyclic order. They all have s sites. For a fixed list of local constraints involving only shifts of word length at most R, all sites of any translate are within circular distance 2Rb of one another in the fiber index. Holding the first 2Rb fibers and a sliding window of that length plus the current one suffices: check a translate once its last site is read. Indeed a still-needed earlier site either differs by ≤2Rb in the linear order or sits in the initial collar. Thus storage is at most

    (4Rb+1)s ≤ (4R+1)N/K = O_R(N^(1−1/d)).

There is no balanced-separator recursion or logarithmic loss. This also covers a character with a large kernel: the width of a fiber times the shift, not just the shift, is the relevant quantity. For a fixed alphabet the number of boundary states is exp(O_R(N^(1−1/d))). Named vertex weights multiply on arrival and polynomial weights can be truncated at the required degree. Given a Cayley table with generators one need not assume an explicit decomposition of G: try generator images in Z/N, propagate each tuple along edges and check consistency. This enumerates the characters in polynomial time for fixed d. N=1 is direct.

## Fixed excess: polynomial decoding instead

Let G=<b,c>, and suppose the three marks 0,b,c are distinct. An occupancy function f:G→{0,1} meets every triple exactly when

    (Af)(x)=f(x)+f(x+b)+f(x+c)=1+g(x)

for g in {0,1,2}^G. For target size t, g has mass e=3t−N. A negative e is impossible. Enumerate nonnegative defect words of mass e with entries ≤2, at most binom(N+e−1,e) words if e≥0. The following gives **at most three** binary decodings per word, and no duplication across words.

All eigenvalues of A are 1+χ(b)+χ(c). Vanishing means the two values are opposite primitive cube roots. Since b,c generate, there are either no such characters or precisely two conjugate characters. In the first case solve once by rational elimination for each right-hand side. In the second let G_0,G_1,G_2 be the classes of a character of order three annihilating A in this sense. A defect word is soluble over Q exactly when its sums on the three classes agree: these are the two left-kernel tests. The real kernel consists of functions constant on those classes with their three constants summing to zero. Solve once over Q and require one representative per class to be binary. The three representative values have fixed sum; at most three 0/1 triples have that sum. Each determines a unique solution by adjusting the three constants. Test the remaining coordinates and endpoint conditions literally.

At exact tiling size e=0 this recovers the three cosets in the singular case. At e=3 in that case, the only possible g have one defect in each class: (N/3)^3 addresses before decoding. At e=1 or 2 in the nonsingular case one needs only the single-site and two-site translates of the impulse response A^(-1)δ_0 added to the uniform vector 1/3. At any fixed e the cost is N^O(e+1), counting arithmetic or using polynomial-bit rational elimination. The weighted sum is formed after checking the marked sites, and different orbits combine by ordinary polynomial multiplication.

This is a statement about a finite harmonic test, not about the maximum over arbitrary real times.
