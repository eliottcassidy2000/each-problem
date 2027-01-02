# A ten-comb cover that every base-safe homogeneous lift escapes

In the [exact ten-comb example](https://github.com/eliottcassidy2000/each-problem/commit/1b098909d8f7dfd3fff93faf226b4b5a875f33a7), the shifts
$$s=(0,649,637,603,527,594,126,968,174,785)/1000$$
make the strict danger arcs cover at a single slice. They cannot obstruct the coupled torus if that slice already clears the base. In fact the joint clearance rises to **at least $1/8$**, robustly under coordinatewise errors at most $1/100$ in the phases after a common shear.

More precisely take at most two base clocks $b_i t$ and ten clocks $f\theta+c_f t$, $1\le f\le10$, with integer coefficients. Suppose for some $t_0,h$ we have
$$
 \|b_i t_0\|\ge2/25,\qquad
 \|c_f t_0+fh-s_f\|\le1/100.
$$
Then $t=j t_0$ for some $j\in\{2,3,5\}$, with $\theta=jh+\theta_j$, clears **all** clocks at $1/8$.

## Sharp base guarantee

A point $x$ with $\|x\|\ge2/25$ can block at most one of these three multipliers at the $1/8$ threshold. Indeed if $|jx-u|,|kx-v|<1/8$ for distinct multipliers then $|ku-jv|<(j+k)/8\le1$. Coprimality forces $u/j=v/k$ to be an integer. Hence $\|x\|<1/(8\max(j,k))\le1/24$, impossible. Two base clocks cannot block all three. The base bound for **these three choices** is sharp: $x=1/2$ kills 2 and $y=3/8$ has distance $1/8$ at both 3 and 5.

For the lifted clocks use these explicit witnesses:

| $j$ | $\theta_j$ | $\min_f\|f\theta_j+js_f\|$ |
|---:|---:|---:|
|2|879/5500|202/1375|
|3|1071/2500|981/5000|
|5|239/440|51/275|

Each last entry exceeds $1/8+j/100$. Thus even after perturbation each choice clears every lifted clock. No optimization is needed to check the table.

## Two consequences

* More generally a bank of $r+1$ pairwise coprime positive multipliers suffices against $r$ base points if the target $d$ satisfies $(j+k)d\le1$ and each initial base distance is at least $d/\max(j,k)$ for every distinct pair. Only the lifted witnesses then need checking.
* For the unperturbed example, among the thousand multiples $js$ only $j=\pm1\bmod1000$ fail to have a **strict** $2/25$ witness. The code tests the complement of the closed bad teeth. The original strict-cover proof handles the two exceptions as well, by reflection.

This does not apply to arbitrary affine intercepts that do not scale with the base parameter, nor to a slice failing the base constraints. It does not prove an unrestricted runner statement.

### Integer and rational replay

```python
from math import lcm
s=[0,649,637,603,527,594,126,968,174,785]
D=1000*lcm(*range(1,11))
def ok(j):
    tiles=[]
    for f,b in enumerate(s,1):
        w=D//(1000*f)
        a=j*b%1000
        for h in range(f+2):
            tiles.append(((1000*h-a-80)*w,(1000*h-a+80)*w))
    r=0
    for l,u in sorted(tiles):
        if l>r: return True
        r=max(r,u)
        if r>=D:return False
    return True
G=[i for i in range(1000) if ok(i)]
assert set(range(1000))-set(G)=={1,999}
from fractions import Fraction as F
for j,t,value in [(2,F(879,5500),F(202,1375)),
                  (3,F(1071,2500),F(981,5000)),
                  (5,F(239,440),F(51,275))]:
    d=[(f*t+F(j*b,1000))%1 for f,b in enumerate(s,1)]
    assert min(min(v,1-v) for v in d)==value>F(1,8)+F(j,100)
```
