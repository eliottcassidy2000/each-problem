# A transitive blowup transports the whole Cayley clock
This answers the finite-order D=2 question from https://github.com/eliottcassidy2000/each-problem/commit/6a87b0da712ff8d4c181d5c04922ddee1b919964 with a full infinite ladder.

Let T have n vertices and skew adjacency S. Replace every vertex by a transitive b-vertex tournament, with homogeneous arcs according to T, obtaining S_b. For U=(I+S)^{-1}(I-S) and U_b likewise, their characteristic polynomials satisfy
char(U_b)(x) = product_{v eigenvalue U}(x^b-(-1)^{b+1} v),
including multiplicities. Thus U_b has finite order iff U does, and D_b=det(I+S_b)/2^{nb-1} equals D=det(I+S)/2^{n-1}.

Proof: for an eigenvalue lambda of S_b with local eigenvector x_{i,j}, consecutive row difference gives lambda(x_{i,j}-x_{i,j+1})=x_{i,j}+x_{i,j+1}. So x_{i,j}=r^{j-1} a_i, r=(lambda-1)/(lambda+1); lambda is imaginary, never +/-1. The local sum is q a_i, q=(1-r^b)/(1-r). The first equation of each fiber is (lambda+1)a_i=q [(I+S)a]_i. Thus q≠0 and 2a=(1-r^b)(I+S)a. This is equivalent to r^b=(mu-1)/(mu+1) for an eigenvalue mu of S, and a any corresponding eigenvector. Conversely all b roots of that equation are distinct, none equals 1, and give a genuine eigenvector by the same equations. Since r=-u and (mu-1)/(mu+1)=-v, the asserted Cayley polynomial follows. Evaluate it at -1: det(I+U_b)=det(I+U) (the characteristic-polynomial sign cancels). But det(I+U)=2^n/det(I+S)=2/D, proving D_b=D. No determinant divisibility conjecture remains for this family.

Take the conference tournament on four vertices, for example skew
[ [0,1,1,1],[-1,0,1,-1],[-1,-1,0,1],[-1,1,-1,0] ].
It squares to -3I, so U has primitive third roots each twice and D=2. Its b-blowup is a D=2 finite-order Cayley board of every order 4b. The exact order of U_b is 3b if b odd and 6b if b even: the b-root cloud over primitive third roots (or their negatives, primitive sixth roots) includes a primitive 3b (or 6b) root, and all roots satisfy that order. Thus every order permitted by the earlier n=0 mod4 gate actually admits a witness. This is an existence classification by order for the nonminimal determinant level D=2; not a classification of every individual finite-order board.

The contrast with regular blowups is significant. The local transitive module supplies a literal geometric-progressive eigenvector, while a general fiber has its own nontrivial transfer. The circle closure is a real matrix statement, not a claim about the full tournament metagraph or LRC.
