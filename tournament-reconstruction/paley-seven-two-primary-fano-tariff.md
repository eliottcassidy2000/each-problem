# The Paley-seven marked 2-primary fiber is a Fano affine cube

The seminar's eight presentations of the marked 2-primary quotient of the Paley tournament at order seven have an exact intrinsic description. The fiber is an affine three-dimensional binary space, with slopes named by the seven Fano lines. Recovering the literal orientation from these marks requires exactly three arc reads, even adaptively. A bank of three works iff its arcs lie on three **nonconcurrent** Fano lines. There are 756 such unordered banks, and no bank confined to one named vertex succeeds.

Use the Paley signs \(i\to j\iff j-i\in\{1,2,4\}\bmod7\). For the 2-primary kernel on the integral sum-zero lattice, the reduction condition is \(L^\top z\equiv0\bmod2\). Indeed \(L^{-1}=L^\top/(nm)\) on the sum-zero space (here n=7,m=2) and \(n\) is odd; the dual sum-zero lattice condition at 2 is just integral coordinates. Every binary even-weight word has an integral sum-zero lift. The kernel on these words is the simplex code of dimension three; exact basis bit masks in vertex order \(0,\ldots,6\) are 29,39,78, as checked by the seven row equations (three independent rows on the six-dimensional even-weight domain). Their seven columns read 3,6,7,5,1,2,4, i.e. every nonzero point of \(\mathbb F_2^3\). Thus the code consists exactly of the evaluation words \(z_t(x)=t(x)\) of all linear functionals t, and its complementary three-sets are the Fano lines.

For any other DRT with these same marks, the row equation on every codeword reads
\[
 x+\sum_{y\to x}y=0.
\]
The three in-neighbors cannot include both \(y\) and \(x+y\), because their sum x would require the third to be zero. Hence each point has one in-neighbor on each of its three incident Fano lines; each line is a directed triangle. From a chosen presentation, record reversals of these triangles by flags \(\epsilon_f\), where the line is indexed by its nonzero normal \(f\in(\mathbb F_2^3)^*\). Reversing a line through x contributes \(t(x)\) to the changed row on codeword \(z_t\). Preserving the code is therefore exactly
\[
 \sum_{f(x)=0,\ f\ne0}\epsilon_f=0 \qquad(x\ne0).
\]
These are the conditions that the dot product of \(\epsilon\) with the constant word plus each linear evaluation word on the seven normals is zero. Their span has dimension four (the constant word and three linear functions are independent). The eight solutions are exactly \(\epsilon_f=f(v)\) for \(v\in\mathbb F_2^3\).

All eight are realized by DRT presentations, not just candidate triangle patterns. The Fano incidence group GL(3,2) has order 168 and preserves the marked kernel. The Paley orientation's stabilizer has order 21: translations and multiplication by a nonzero quadratic residue give 21; the stabilizer of root 0 acts by rotating its out-neighbor directed triangle (1,2,4), and this action is faithful because each incoming vertex has a different unique out-neighbor in that triangle. Thus its GL(3,2) orbit has size eight, exactly filling the affine cube.

Finally, each arc on a line of normal f reads exactly the bit \(f(v)\) after subtracting a known reference orientation. Three independent normal vectors recover v, and fewer than three binary reads cannot distinguish eight cases. Three distinct normals are dependent iff they sum to zero, equivalently their three lines are concurrent. The number of unordered independent triples is \(7\cdot6\cdot4/6=28\), with three possible arcs on each line; hence 756 banks. This concerns the Paley-seven 2-primary observer only. The n-primary observer in the seminar's comparison leaves a single converse bit instead and is a different quotient.
