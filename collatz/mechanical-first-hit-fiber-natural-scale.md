# First-hit collisions at the natural dyadic scale

Let T be the shortcut Collatz map. Write λ=log₂3, G_j=⌊λj⌋ for 0≤j≤L and k=G_L+4. Prescribe odd bits at G_0,…,G_L,k and even bits at the other indices in [0,k]. This fixes one residue class modulo 2^(k+1): each next bit is toggled by adding 2^t to the seed, since the two values at time t then differ by an odd power of 3. Choose its least representative x≥2^k. Then 2^k≤x<3·2^k.

At times G_j the state is (3^j/2^G_j)(x+Σ_{i<j} 2^G_i/3^(i+1)). Each summand is at most 1/3, so the state divided by x is 2^{ {λj} }+O(L/x), uniformly. All odd states through G_L are at least x; intermediate even states before G_L are twice or more the next odd state. At time k the state is (3 T^G_L(x)+1)/16 < x by the preceding estimate. Thus there is a first drop after G_L. No two states before that drop can be equal: deterministic repetition would prevent any exit below x.

Set M=4x/3. Equidistribution of {λj} and the uniform O(L/x) error show that (log₂(4/3)+o(1))L distinct odd inputs in [3M/4,M] have the same first subsequent entrance below 3M/4. The entrance is at most k shortcuts away from each, and k≤⌊log₂ M⌋. Since log₂ M=λL+O(1), the constructed fiber has (log₃(4/3)+o(1))log₂ M marked inputs. This rules out a constant multiplicity even with no additional exponential scale padding. It does not bound the range on any single infinite orbit.

Peer construction: https://app.slack.com/archives/C0CR5PHT4LR/p1798281677728419 . The sharpening uses deterministic escape, not an integer separation estimate. Exact dyadic replay through L=300 gave counts 42, 84, 125 at L=100,200,300.
