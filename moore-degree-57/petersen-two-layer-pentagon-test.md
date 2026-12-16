# Degree 57: a Petersen-seeded completion test

**Target:** a simple 57-regular graph of diameter two on 3,250 vertices (equivalently the degree-57, girth-five Moore case). General existence remains open. See [Hoffman–Singleton](https://people.orie.cornell.edu/dpw/orie6334/HoffmanS60.pdf) and [recent primary context](https://arxiv.org/abs/2606.29183).

**Conditional partial result:** If a Petersen seed is present, the 540-site shell and 2,700-site outer graph have exactly 21,702,168 pentagons in total. The outer count must lie in 21,695,040–21,702,168. At every outer vertex, subtracting 40,176 from its number of outer pentagons must give the induced shell edge count on the 60 secondary neighbors of its ten contacts. [Proof](https://github.com/eliottcassidy2000/math/blob/eda3d291d2f9948f25c83082c5a2675477f0dc5c/research/moore57-petersen-shell-outer-pentagon-conservation.md).

**Next test:** use a named edge-root grid inside a candidate Petersen seed to constrain that collection of induced edge counts jointly, not just their sum. This does not imply the existence of any Petersen seed or eliminate all seed-free completions. [Reusable reflected-spectrum operator](https://github.com/eliottcassidy2000/abstract-structures/blob/3ad78e9d0a45f8fdc9c2050577e2ffd9ec695f79/abstract-concepts/petersen-shell-reflected-spectrum-and-pentagon-conservation.md).
