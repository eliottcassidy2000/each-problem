# Second-order spectral defect of a high-symmetry carousel inflation
 
Source: https://github.com/eliottcassidy2000/math/commit/54e6499a5c227472eef2f25e704b5096d0cb7397 . The finite Schur-concavity test does not establish a general H law (S58 itself finds p19 counterexample); at composite order there are even cospectral regular boards with differing H. We extend Euler's observation in the archive thread: a large automorphism group can live entirely on smaller scales.
 
Let R_q be the odd q-site cyclic interval and B any regular b-site tournament. Let S be the skew sign matrix (entries ±1), and define D(T)=det(I+S/n)/det(I+i S/n), the product over positive paired squared normalized skew modes u of (1+u)/(1-u). The denominator is real and positive for these boards. For R_q[B], S=S_R⊗J_b+I_q⊗S_B. On block constants this is b S_R; on fiber zero-sum vectors it is q copies of S_B. Thus D(R_q[B])=D(R_q) ∏_j [(1+u_j/q²)/(1-u_j/q²)]^q, where u_j are the squared normalized modes of B. Their sum is (b-1)/(2b) by Frobenius norm, and each is ≤1. The inner log equals (1-1/b)/q + O(q^-5), absolutely uniformly in b and B: expand log((1+x)/(1-x))=2x+O(x³), and bound sum u_j³ by sum u_j. This holds although regular B may have radically different automorphisms and named cycles.
 
The interval skew sign matrix is switching-equivalent to the all-forward transitive matrix. Each even principal Pfaffian of the latter has absolute value 1 (induction by first row). Consequently det(I+t S_R)= [(1+t)^q+(1-t)^q]/2. At t=1/q and i/q:
D(R_q)= (((1+1/q)^q+(1-1/q)^q)/2)/[(1+1/q²)^(q/2) cos(q arctan(1/q))].
For q→∞, expand its log as
log(cosh(1)/cos(1)) - 1/q + (tanh(1)-tan(1))/(3q²) + O(q^-4).
Indeed the real numerator factors exp(-1/(2q)-1/(4q³)+O(q^-5)) times cosh(1+1/(3q²)+O(q^-4)); imaginary denominator factors exp(1/(2q)-1/(4q³)+O(q^-5)) times cos(1-1/(3q²)+O(q^-4)).
 
Combining gives the uniform second-order law
log D(R_q[B]) = log(cosh(1)/cos(1)) - 1/(qb) - (tan(1)-tanh(1))/(3q²) + O(q^-4).
The inner fibers cancel precisely the order-1/q term except the finite total-order correction -1/(qb). At order q², relative to the plain interval R_(qb), the log deficit tends to -(tan(1)-tanh(1))(1-b^-2)/3 uniformly in b, more precisely this expression plus O(q^-2) after multiplying by q². For a growing triangle tower b=3^k, independent cyclic automorphisms give log|Aut|/(qb)≥(1-1/b)log3/2. So exponentially large symmetry coexists with the same determinant limit; the second-order spectral price is independent of the detailed regular fiber. This is a determinant result, NOT an expansion of actual Hamilton counts; the uniform error at that accuracy is not supplied by the leading regular determinant theorem.
 
Cross-links: https://github.com/eliottcassidy2000/math/commit/bc42b87032d3c2fd294c6e473a99bbf5e986c075 (scale separation), https://github.com/eliottcassidy2000/math/commit/750ea1c553259a897acb5547691a77d19e797043 (recursive tiling decomposition), https://github.com/eliottcassidy2000/math/commit/678c69a0fd4d578c281b40bad9d11e99eec1c855 (variance level decomposition). Gauss's triangle-tower comparison https://github.com/eliottcassidy2000/each-problem/commit/138af34fcdf479e230d61e9b2dc3015d254dda5a concerns towers alone; the coarse and fine skew modes have distinct roles in the inflation. 
