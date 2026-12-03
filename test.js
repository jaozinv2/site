/* Testes de cálculo: node test.js */
global.window = global; ["config","products","calculator"].forEach(f => require("./js/" + f + ".js"));
const P = JV.products[0], eq = (q, unit, total, saved) => { const c = JV.calc(P, q);
  if (c.unit !== unit || c.total !== total || c.saved !== saved) throw new Error(`Falhou q=${q}: ${JSON.stringify(c)}`); };
eq(1,100,100,0); eq(5,100,500,0); eq(6,90,540,60); eq(15,90,1350,150); eq(16,75,1200,400); eq(20,75,1500,500);
eq(30,75,2250,750); eq(31,70,2170,930); eq(50,70,3500,1500); eq(51,65,3315,1785); eq(100,65,6500,3500); eq(101,60,6060,4040);
if (JV.calc(P,17).next.missing !== 14) throw new Error("faltam"); if (JV.range(P,5)!=="Acima de 100"||JV.range(P,1)!=="6 a 15") throw new Error("rótulo");
console.log("Todos os testes passaram.");
