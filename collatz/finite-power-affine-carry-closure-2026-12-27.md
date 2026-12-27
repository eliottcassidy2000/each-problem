# Deciding whether a power of a substitution closes an affine carry register

Start with the [affine common-slope criterion](https://github.com/eliottcassidy2000/each-problem/commit/4c41326d98857608a0ff096c5423eb664f63719b). A physical code has a common block length L and odd count h, hence common slope r=2^L/3^h; let C:A->Z be the exact integer carry at each source letter. Source substitution sigma is q-uniform. Define the finite lane maps f_j:A->A, f_j(a)=sigma(a)_j. They act on read functions p:A->C(A) by p -> p∘f_j.

Let S_0={C} and S_(k+1)={p∘f_j : p in S_k, 0<=j<q}. These are exactly the carry reads of the lanes of sigma^k, up to the digit-order convention (the set is independent of which convention lists first). A read p is affine in C iff there are rational a,b with p(s)=a+b C(s) for every s in A. This is an exact finite test by choosing two distinct carry values, solving a,b, and testing all letters. If C is constant, the physical output is periodic.

**Criterion.** If some k>=1 has all S_k reads affine in C, then any aperiodic physical output has a transcendental Collatz seed. Apply the common-slope proof to sigma^k: it fixes the same source, has length q^k, and each lane is a constant, identity or reflection on the finite carry palette. The seed and physical coding do not change. Thus the affine proof can be used at a higher level even when literal first-level lanes fail.

Existence of such a k is decidable by iterating S_k until a collection repeats. There are at most |C(A)|^|A| functions in the full read space and hence finitely many collections. If no successful collection occurred before a repeat, no later depth can work. This is not a decision procedure for seed algebraicity; a failed closure test leaves the case open.

## Permutation/constant lanes, injective carry, exact classification

Suppose each lane is constant or a permutation of A and C is injective, with at least two distinct values. Let S be the set of nonconstant lane permutations. Constants disappear from the nonconstant composition bank. Let H be the affine permutation subgroup of the carry palette: H={1} or H={1,R}, where R is the reflection if the palette is centrally symmetric.

Then a power closes iff S is empty, or a singleton, or S={g,gh} where H={1,h}, g normalizes H. In the latter case a closing power is any k with g^k in H.

Proof: any successful power requires S^k⊆H. Nonempty products have nondecreasing cardinality |S^j| since multiplying by a named member is injective. Hence |S|<=2. A singleton always closes by finite permutation order. If |S|=2 and k=1 the classification is immediate. If k>=2 then |S^2|=2. Write S=g{1,h'} with h' nontrivial. Both gS and gh'S are all of S^2, forcing h'S=S. Thus h' acts freely by left multiplication on S, and h'^2=1. The equality h'g{1,h'}=g{1,h'} forces g^-1 h'g=h', so g commutes with h'. Therefore S^j=g^j{1,h'} at all j. If such a set lies in H it equals H, giving h'=h and g^j∈H; conversely finite order yields such j. The classification is for this specified permutation/constant model only.

## A genuinely non-affine first-level example

Use alphabet {A,B,C}, pi=(A B) fixing C, and sigma(a)=pi(a)ABC, prolongable on C. Code A,B,C by 1110,1101,1011, respectively. Their common length 4, odd count 3 physical carries are 19,23,29 in the convention of the integer forward numerator. The variable lane swaps 19 and 23 while fixing 29, which is not affine, because the palette is not centrally symmetric. Consequently the original first-level affine test fails.

In sigma^2, the only nonconstant lane is pi^2=id; all other lanes are constants. Thus the square criterion holds. The source is aperiodic: a period not divisible by four would match different constant residue lanes, and a period divisible by four can be divided by four on the permutation lane, applying its inverse. The three block words are distinct, so periodicity of their physical output would imply eventual periodicity of the aligned source. The output is therefore aperiodic and has a transcendental seed, even though its first-level carry closure failed and it has three observed carry values.

This is a finite closure theorem for a specific physical read, not a general automatic-number theorem. Archive lenses: [finite reset alphabet](https://github.com/eliottcassidy2000/math/commit/ac540b72b43e2b45423e04d062016a39ccb40c20), [finite-alphabet moment rigidity](https://github.com/eliottcassidy2000/math/commit/6f08b05f9dbeb5f5a920608420ae6fd1bcc33fa6), [constant-length marked compiler](https://github.com/eliottcassidy2000/math/commit/19150578e9a7d42a2bf0aad88969714d53d2e564), and [two-return-word alternative](https://github.com/eliottcassidy2000/each-problem/commit/8d625c0fb3eb818d53eb4f4982f1d4d4511286d7).
