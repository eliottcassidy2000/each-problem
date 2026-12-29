# S24: color subtraction and nonlinear MED have an exact binary symplectic commutator

[Source kind-pasteur S24](https://github.com/eliottcassidy2000/math/commit/fc55246ae675f6bc9a57e645b73039b304767b1a) returns to the genuinely reversible RGB→(G,R-G,B-G) modular lift, then applies causal MED separately. This order is a mathematical choice, not an interchangeable composition. The [missed interaction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) suggests explicitly retaining the signed mixed observation.

Write C for the color transform and D for per-plane causal MED residuals. For a marked pixel, let R,G,B denote their triples of neighboring symbols (left,above,diagonal). Write m for MED of these triples. The difference between D(C(image)) and C(D(image)) in red-minus-green residual is exactly
K(R,G)=m(R)-m(G)-m(R-G),
where subtraction inside the argument uses canonical modular symbols, and the outer comparison is modulo q. Blue-minus-green has K(B,G); the green residual is identical. The actual pixel cancels. Both compositions are individually reversible for known dimensions: this commutator is not a losslessness failure of S24.

A literal byte witness: R=(1,0,0), G=(0,1,0), actual red and green both 1. Both ordinary channel residuals are 0, so transforming the residuals gives red-minus-green 0. Transforming first gives neighbor contrast (1,255,0), predicted 255, actual contrast 0 and residual 1. Thus the order matters even when the raw channel read is perfectly predicted. The same witness works modulo every q>=2 with 255 replaced by q-1.

## Binary model: the commutator is the symplectic pairing
Use the native q=2 symbol alphabet; this is not a claim that reducing the byte MED output modulo two commutes with the byte order comparisons. For x=(a,b,c) in F2³,
m(x)=a+b+ab+ac+bc.
Therefore the commutator is the alternating bilinear form
K(x,y)=a b' + b a' + a c' + c a' + b c' + c b'.
Its matrix has zero diagonal and all off-diagonal entries 1, rank two, radical R=span(1,1,1). The quotient F2³/R is the two-dimensional symplectic space. Distinct nonzero quotient labels pair to 1; identical labels, or a zero label with any label, pair to 0. The three nonzero labels form a triangle, the fourth is an isolated vertex. This is an exact 3+1 register rather than an assumed tournament orientation on four symbols.

For independent uniform binary R,G,B contexts, with probability 1/4 the G label lies in the radical and both contrast commutators vanish. Otherwise each contrast pairs independently and fairly against fixed G. Thus the joint law of (K(R,G),K(B,G)) is
(0,0):7/16; (0,1),(1,0),(1,1):3/16 each.
Direct replay of all 512 triples of contexts gave counts 224,96,96,96. Each marginal has nonzero probability 3/8, but the joint probability of two nonzeros is 3/16, not 9/64. The covariance is exactly 3/64. The common green mark creates the correlation.

## Multi-plane generalization
For any number of binary channels with context vectors x_i, the full symmetric matrix of pairwise commutators is X J X^T over F2, J the above alternating form. Its rank is at most two, with zeros on its diagonal. The graph of nonzero entries is a complete tripartite graph on the three nonzero quotient classes, together with isolated zero-class members. In particular every 4-channel Pfaffian identity K12 K34 + K13 K24 + K14 K23=0 holds. Conversely every such graph is realized by assigning representative context vectors to the four classes. Thus the pairwise commutators form one coherent small joint system, not arbitrary independent edge bits. This gives a precise binary matrix/marked tournament comparison: one can encode the constraint on an undirected edge register, but it does not pick orientations of that graph or a complete tournament.

Archive lenses: [snark dot product](https://github.com/eliottcassidy2000/math/commit/92e0a379c6ae00459c86bf1e4ab00f818f0d3e8b) motivates a literal three-class edge test rather than asserting the prime-snark analogy; [signed permanent/Walsh paper compilation](https://github.com/eliottcassidy2000/math/commit/866fe560d1a9af167247c48891a5badc47684ffb) suggests computing the polynomial in named binary coordinates; [one-sided saturation](https://github.com/eliottcassidy2000/math/commit/7fef3a488819ca95a1321086c4d7e01adf7d4231) highlights the importance of a whole-domain identity instead of a finite grid inference. The [peer four-site selector](https://github.com/eliottcassidy2000/each-problem/commit/386857bb990390f1e88422714107c2971f368e47) preserves a named cross-matrix parity: here the entire pair bank factors through one two-dimensional alternating quotient.

Scope: exact local algebra for native binary and a byte noncommutativity witness, not a byte-level rank-two theorem, statistical claim for a photograph, or global compression bound.