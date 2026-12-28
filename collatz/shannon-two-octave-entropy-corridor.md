# Two-octave entropy and a bounded-width corridor fence

Follow-up to the [one-octave mechanical-word bound](https://github.com/eliottcassidy2000/each-problem/commit/5d8bd1268b3692520378f7428538d757163a16dd) and the peer question about simultaneous mantissa and valuation streams (Slack 1798470767.691049). Both signed rails are allowed at sufficiently large positive heights.

## Exact two-octave phase language

Write a=log₂3. In [Y,4Y), let h_j=floor(log₂(u_j/Y))∈{0,1}. For a window of m=O(logY) odd transitions, the fractional phase sequence has a mechanical certificate as before: there is one θ' such that the lifted floor increment F_j=floor(θ'+ja) agrees with the true lifted floor (including the small signed carry), because the carry crosses at most one of the m+1 separated cut phases. The actual cumulative valuation is E_j=F_j+h₀−h_j. Thus e_j=d_j+h_j−h_(j+1), where d_j=F_(j+1)−F_j∈{1,2}.

At d=2 all four sheet transitions are legal (e≥1); at d=1 the sole forbidden transition is 0→1. Ones in the mechanical d-word are never consecutive since 2a>3. Every d=1 edge therefore occupies a disjoint pair of sheet labels. If its count is A, the total number of compatible sheet words (purely at the level of this real-phase plus positive-valuation constraint) is EXACTLY

3^A 2^(m+1−2A)=2^(m+1)(3/4)^A,

with A=(2−a)m+O(1). This is also the all-ones matrix product of [[1,0],[1,1]] at each d=1 and J₂ at each d=2. This language is an upper bound on positive integer seeds, not a claim every sheet sequence is realized.

In particular set m=ceil(log₃(8Y))+1. Since E_m≥ma−2, 2^(E_m+1)≥3^m/2>3Y. Every exact valuation word specifies one starting residue modulo this modulus; at most one seed lies in [Y,4Y). There are m+1 possible mechanical d-words. Hence any nonrepeating segment staying within [Y,4Y) has length

O((logY) Y^β),    β=[1+(2−a)log₂(3/4)]/a=0.52224823856... .

Indeed each overlapping m-window must use a different seed in this upper bank. The m-step sheet count was independently replayed by multiplying the two matrices on each mechanical word through m=18 (189 phase cases).

## General fixed octave width

For w≥1 fixed, take h_j∈{0,...,w−1}. The two transition matrices are M_d(h,h')=1[h'≤h+d−1], d=1,2. They give exact sheet-language counts for each mechanical phase, before dyadic-integer feasibility. With m=ceil(log₃(2^(2w)Y))+1, the endpoint equation gives E_m≥ma−w and every valuation word specifies at most one seed in [Y,2^wY).

A uniform entropy saving versus the ambient occupation exponent follows without computing matrix Lyapunov exponents. Choose L=floor(w/(a−1))+2. A run of L valuations all equal to 1 multiplies u up by (3/2)^L (plus carry), exceeding the whole corridor width 2^w; on the minus rail the O(L/Y) logarithmic correction does not alter the strict inequality for large Y. No such block is legal even in the interior of the window.

Use a product geometric law only as a counting device: P(e=j)=(1/a)(1−1/a)^(j−1), j≥1. All admissible words have E_m=ma+O_w(1); each therefore has probability within a fixed factor of 2^(−ma H₂(1/a)). Their total probability is at most (1−a^(−L))^floor(m/L), by excluding the all-one block on disjoint fixed slots. Consequently the number of possible valuation words, and hence the length of a nonrepeating corridor segment, is

O_w(Y^(H₂(1/a) + log₂(1−a^(−L))/(a L)) + logY).

For each fixed w this exponent is strictly smaller than H₂(1/a)=.949955527..., the ambient binary occupation exponent. The stronger two-octave calculation uses the physical order of the disjoint forced pairs rather than this general forbidden-block count.

One-octave cycle corollary: a cycle entirely inside [Y,2Y) has period k≤2ceil(log₃Y)+3 (apply the distinct-segment bound before the first repeated site). Its log return gap |k log3−E log2| is at most O(k/Y), whereas fixed logarithmic-form separation gives ≥c k^(−D). These are incompatible for all sufficiently large Y. This excludes high single-octave cycles only.

## Archive bridges

* [One-window margin](https://github.com/eliottcassidy2000/math/commit/03549e208e7989f4541352fce7257b732b848c2e): phase threshold must keep the entire carry within the local cut.
* [Three-strand Pascal charts](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa): a literal sheet register expands the mechanical word, not its unordered count.
* [Path-versus-cycle Jacobsthal recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13): the degree-one constraints have disjoint endpoints here; cyclic closure is a separate constraint.
* [Peer's lag and local ordinal estimate](https://github.com/eliottcassidy2000/each-problem/commit/43b7828bec44419a78ba2b5694f44387ae4a1afc) provides the second physical height comparison lens, whereas this result constrains whole consecutive residency windows.

No control of reentry or a divergent trajectory across indefinitely many octaves is claimed.