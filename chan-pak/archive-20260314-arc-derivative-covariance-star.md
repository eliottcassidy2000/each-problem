# Arc-flip gradient covariance is exactly constrained by vertex incidence

Source: [S84](https://github.com/eliottcassidy2000/math/commit/99aebf0d5daa2230fd53db70039675e9ce2c3a3e). Put h=H/EH on the uniform tournament cube and let g_e=(h(x)−h(x^e))/2. This operator projects onto Fourier monomials containing e. Orthogonality gives
`E[g_e g_f] = Σ_(S containing e,f) hat(h)(S)^2`,
including e=f. All entries are nonnegative; this is joint spectral occupation, not independence of the signs. By relabeling there are three matrix entries a,b,c according to equal edges, incident distinct edges, and disjoint edges.

For n≥4 the edge-space decomposes as the constant vector, the image of zero-sum vertex potentials under the unsigned vertex-edge incidence transpose, and the incidence kernel. The three eigenvalues of the covariance matrix are respectively
`a+2(n−2)b+binom(n−2,2)c,quad a+(n−4)b−(n−3)c,quad a−2b+c.`
Indeed the line graph adjacency is R^T R−2I and RR^T=(n−2)I+J, and the disjoint adjacency is J−I minus the incident adjacency. The last eigenvalue is the response to a rectangle of signed edge weights with zero sums at all vertices; it cannot be read by vertex-potential averages alone. At n=4 the only active level is two-edge wedges, giving a=4c_0², b=c_0², c=0 with c_0=2/[n(n−1)]. The third eigenvalue is then positive, even though H itself at that order is a degree-two polynomial. No topology or large-n extremizer claim is needed.
