# Sharp root radius for even theta graphs over one fixed coordinate field

Fix an even path length L>=4 and put s=L-1. For r parallel length-L paths with common terminals, the maximum modulus R_r of a chromatic root satisfies

R_r^s=s*r / (log r - log log r + log s + o(1)).

Every such graph has a faithful unit-distance embedding in Q(i) and is bipartite of girth 2L for r>=2. This is the clean text edition of the worked note. It refines a fixed-length lower bound, not a uniform assertion over growing L. The chromatic polynomial and general theta context are classical; see [Sokal's paper and its section 8](https://arxiv.org/abs/cond-mat/0012369). The [earlier length-three analysis](https://github.com/eliottcassidy2000/proven-conjectures/commit/0149f6f8c52f5366bfe58ff82817853397c45002) uses a different coordinate construction.

## Coordinates

Take endpoints 0,L-2 and path interiors u+j for j=0,...,L-2, where u is a nonreal rational Gaussian unit. Consecutive interiors differ by 1 and terminal steps have modulus 1. Nonconsecutive sites on one such lane are not unit apart; any extra terminal contact forbids finitely many u. Between lanes each unwanted equality or unit distance excludes finitely many rational Gaussian units, since the other lane's translate is nonreal and thus cannot be the center of the unit circle traced by the moving point. Choose finitely many lanes successively, avoiding these finite sets, from the rational Cayley parameterization.

## Radius

Use z=q-1 and B=(z^L-1)/(z+1). The same-color and different-color terminal counts for one path are B+1 and B respectively, by powering the all-other-colors transition matrix. Hence P=q(B+1)^r+q(q-1)B^r and large roots solve (1+1/B)^r=-z. Let w0>0 solve s w0+log(w0)=log r, let A=(r/log r)^(1/s), and note s w0=log r-log log r+log s+o(1).

For |z|>=c A with any fixed c>0, put x=r/|z|^s. The modulus equation gives

log|z| = rlog|1+1/B|le x+O_s(log r/A)=x+o(1),

because B=z^s(1+O_s(1/|z|)). Thus s x+log x >= log r-o(1) and x>=w0-o(1). Roots with |z|<c A are irrelevant to the upper radius, e.g. take c=1/2.

For the lower radius parameterize z=(r/w)^(1/s) on the branch near positive real values. On the disk of radius 1 about w0+i*pi,

rlog(1+1/B(z))-log z-ipi
= w-w0-ipi+rac1slog(w/w0)+O_s(log r/A).

Logs are analytic on that disk for large r. The log term is O_s(1/log r); Rouché gives a zero, and the displayed equality shows w=w0+i*pi+o(1). Exponentiating gives the required chromatic root; |w|=w0+o(1). This matches the upper radius for |z|. Changing from |z| to |q| affects r/R_r^s by at most O_s(log r/A)=o(1), so the two-term formula applies to q as stated.

No conclusion about unrestricted chromatic numbers or about positive real chromatic roots of general rational unit graphs.
