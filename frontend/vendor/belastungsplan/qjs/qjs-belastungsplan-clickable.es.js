// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = process.env.NODE_ENV === "production" ? {} : Object.freeze({}), n = process.env.NODE_ENV === "production" ? [] : Object.freeze([]), r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), ee = (e) => x(e).slice(8, -1), S = (e) => x(e) === "[object Object]", C = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, te = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ne = /* @__PURE__ */ e("bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"), re = 1e4, ie = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > re && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, ae = /-\w/g, w = /* @__PURE__ */ ie((e) => e.replace(ae, (e) => e.slice(1).toUpperCase())), oe = /\B([A-Z])/g, T = /* @__PURE__ */ ie((e) => e.replace(oe, "-$1").toLowerCase()), se = /* @__PURE__ */ ie((e) => e.charAt(0).toUpperCase() + e.slice(1)), ce = /* @__PURE__ */ ie((e) => e ? `on${se(e)}` : ""), le = (e, t) => !Object.is(e, t), ue = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, E = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, de = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, fe = (e) => {
	let t = g(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, pe, me = () => pe ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function he(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? ye(r) : he(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var ge = /;(?![^(]*\))/g, _e = /:([^]+)/, ve = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function ye(e) {
	let t = {};
	return e.replace(ve, (e) => e.startsWith("/*") ? "" : e).split(ge).forEach((e) => {
		if (e) {
			let n = e.split(_e);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function be(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = be(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var xe = "html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot", Se = "svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view", Ce = "annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics", we = /* @__PURE__ */ e(xe), Te = /* @__PURE__ */ e(Se), Ee = /* @__PURE__ */ e(Ce), De = /* @__PURE__ */ e("itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
function Oe(e) {
	return !!e || e === "";
}
function ke(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Ne(e[i], t[i], n);
	return r;
}
function Ae(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Ne(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function je(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? Ae(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = u(e, r), a = u(t, r);
		if (i && !a || !i && a || !Ne(e[r], t[r], n)) return !1;
	}
	return Pe(e) === Pe(t);
}
function Me(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Ne(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? Me(e, t, n, ke) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : Me(e, t, n, je) : String(e) === String(t))));
}
function Pe(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? x(e) : String(e);
}
// node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
function Fe(e, ...t) {
	console.warn(`[Vue warn] ${e}`, ...t);
}
var D, Ie = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && D && (D.active ? (this.parent = D, this.index = (D.scopes || (D.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = D;
			try {
				return D = this, e();
			} finally {
				D = t;
			}
		} else process.env.NODE_ENV !== "production" && this._warnOnRun && Fe("cannot run an inactive effect scope.");
	}
	on() {
		++this._on === 1 && (this.prevScope = D, D = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (D === this) D = this.prevScope;
			else {
				let e = D;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function Le() {
	return D;
}
var O, Re = /* @__PURE__ */ new WeakSet(), ze = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, D && (D.active ? D.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Re.has(this) && (Re.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ue(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, nt(this), Ke(this);
		let e = O, t = Qe;
		O = this, Qe = !0;
		try {
			return this.fn();
		} finally {
			process.env.NODE_ENV !== "production" && O !== this && Fe("Active effect was not restored correctly - this is likely a Vue internal bug."), qe(this), O = e, Qe = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Xe(e);
			this.deps = this.depsTail = void 0, nt(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Re.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Je(this) && this.run();
	}
	get dirty() {
		return Je(this);
	}
}, Be = 0, Ve, He;
function Ue(e, t = !1) {
	e.flags |= 8, t ? (e.next = He, He = e) : (e.next = Ve, Ve = e);
}
function We() {
	Be++;
}
function Ge() {
	if (--Be > 0) return;
	if (He) {
		let e = He;
		for (He = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Ve;) {
		let t = Ve;
		for (Ve = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Ke(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function qe(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Xe(r), Ze(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Je(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Ye(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Ye(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === rt) || (e.globalVersion = rt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Je(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = O, r = Qe;
	O = e, Qe = !0;
	try {
		Ke(e);
		let n = e.fn(e._value);
		(t.version === 0 || le(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		O = n, Qe = r, qe(e), e.flags &= -3;
	}
}
function Xe(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), process.env.NODE_ENV !== "production" && n.subsHead === e && (n.subsHead = i), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Xe(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Ze(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Qe = !0, $e = [];
function et() {
	$e.push(Qe), Qe = !1;
}
function tt() {
	let e = $e.pop();
	Qe = e === void 0 || e;
}
function nt(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = O;
		O = void 0;
		try {
			t();
		} finally {
			O = e;
		}
	}
}
var rt = 0, it = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, at = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0, process.env.NODE_ENV !== "production" && (this.subsHead = void 0);
	}
	track(e) {
		if (!O || !Qe || O === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== O) t = this.activeLink = new it(O, this), O.deps ? (t.prevDep = O.depsTail, O.depsTail.nextDep = t, O.depsTail = t) : O.deps = O.depsTail = t, ot(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = O.depsTail, t.nextDep = void 0, O.depsTail.nextDep = t, O.depsTail = t, O.deps === t && (O.deps = e);
		}
		return process.env.NODE_ENV !== "production" && O.onTrack && O.onTrack(s({ effect: O }, e)), t;
	}
	trigger(e) {
		this.version++, rt++, this.notify(e);
	}
	notify(e) {
		We();
		try {
			if (process.env.NODE_ENV !== "production") for (let t = this.subsHead; t; t = t.nextSub) t.sub.onTrigger && !(t.sub.flags & 8) && t.sub.onTrigger(s({ effect: t.sub }, e));
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Ge();
		}
	}
};
function ot(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) ot(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), process.env.NODE_ENV !== "production" && e.dep.subsHead === void 0 && (e.dep.subsHead = e), e.dep.subs = e;
	}
}
var st = /* @__PURE__ */ new WeakMap(), ct = /* @__PURE__ */ Symbol(process.env.NODE_ENV === "production" ? "" : "Object iterate"), lt = /* @__PURE__ */ Symbol(process.env.NODE_ENV === "production" ? "" : "Map keys iterate"), ut = /* @__PURE__ */ Symbol(process.env.NODE_ENV === "production" ? "" : "Array iterate");
function k(e, t, n) {
	if (Qe && O) {
		let r = st.get(e);
		r || st.set(e, r = /* @__PURE__ */ new Map());
		let i = r.get(n);
		i || (r.set(n, i = new at()), i.map = r, i.key = n), process.env.NODE_ENV === "production" ? i.track() : i.track({
			target: e,
			type: t,
			key: n
		});
	}
}
function dt(e, t, n, r, i, a) {
	let o = st.get(e);
	if (!o) {
		rt++;
		return;
	}
	let s = (o) => {
		o && (process.env.NODE_ENV === "production" ? o.trigger() : o.trigger({
			target: e,
			type: t,
			key: n,
			newValue: r,
			oldValue: i,
			oldTarget: a
		}));
	};
	if (We(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && C(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === ut || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(ut)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(ct)), f(e) && s(o.get(lt)));
				break;
			case "delete":
				i || (s(o.get(ct)), f(e) && s(o.get(lt)));
				break;
			case "set": f(e) && s(o.get(ct));
		}
	}
	Ge();
}
function ft(e) {
	let t = /* @__PURE__ */ j(e);
	return t === e || (k(t, "iterate", ut), /* @__PURE__ */ A(e)) ? t : /* @__PURE__ */ tn(e) ? /* @__PURE__ */ en(e) ? t.map((e) => on(an(e))) : t.map(on) : t.map(an);
}
function pt(e) {
	return k(e = /* @__PURE__ */ j(e), "iterate", ut), e;
}
function mt(e, t) {
	return /* @__PURE__ */ tn(e) ? on(/* @__PURE__ */ en(e) ? an(t) : t) : an(t);
}
var ht = {
	__proto__: null,
	[Symbol.iterator]() {
		return gt(this, Symbol.iterator, (e) => mt(this, e));
	},
	concat(...e) {
		return ft(this).concat(...e.map((e) => d(e) ? ft(e) : e));
	},
	entries() {
		return gt(this, "entries", (e) => (e[1] = mt(this, e[1]), e));
	},
	every(e, t) {
		return yt(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return yt(this, "filter", e, t, (e) => e.map((e) => mt(this, e)), arguments);
	},
	find(e, t) {
		return yt(this, "find", e, t, (e) => mt(this, e), arguments);
	},
	findIndex(e, t) {
		return yt(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return yt(this, "findLast", e, t, (e) => mt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return yt(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return yt(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return xt(this, "includes", e);
	},
	indexOf(...e) {
		return xt(this, "indexOf", e);
	},
	join(e) {
		return ft(this).join(e);
	},
	lastIndexOf(...e) {
		return xt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return yt(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return St(this, "pop");
	},
	push(...e) {
		return St(this, "push", e);
	},
	reduce(e, ...t) {
		return bt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return bt(this, "reduceRight", e, t);
	},
	shift() {
		return St(this, "shift");
	},
	some(e, t) {
		return yt(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return St(this, "splice", e);
	},
	toReversed() {
		return ft(this).toReversed();
	},
	toSorted(e) {
		return ft(this).toSorted(e);
	},
	toSpliced(...e) {
		return ft(this).toSpliced(...e);
	},
	unshift(...e) {
		return St(this, "unshift", e);
	},
	values() {
		return gt(this, "values", (e) => mt(this, e));
	}
};
function gt(e, t, n) {
	let r = pt(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ A(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => _t(a.next(), n), i !== vt[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => _t(a._next(), n);
	}
	return a;
}
function _t(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var vt = Array.prototype;
function yt(e, t, n, r, i, a) {
	let o = pt(e), s = o !== e && !/* @__PURE__ */ A(e), c = o[t];
	if (c !== vt[t]) {
		let t = c.apply(e, a);
		return s ? an(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, mt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function bt(e, t, n, r) {
	let i = pt(e), a = i !== e && !/* @__PURE__ */ A(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = mt(e, t)), n.call(this, t, mt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? mt(e, c) : c;
}
function xt(e, t, n) {
	let r = /* @__PURE__ */ j(e);
	k(r, "iterate", ut);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ nn(n[0]) ? (n[0] = /* @__PURE__ */ j(n[0]), r[t](...n)) : i;
}
function St(e, t, n = []) {
	et(), We();
	let r = (/* @__PURE__ */ j(e))[t].apply(e, n);
	return Ge(), tt(), r;
}
var Ct = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), wt = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function Tt(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ j(this);
	return k(t, "has", e), t.hasOwnProperty(e);
}
var Et = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? qt : Kt : i ? Gt : Wt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = ht[t])) return e;
			if (t === "hasOwnProperty") return Tt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ M(e) ? e : n);
		if ((_(t) ? wt.has(t) : Ct(t)) || (r || k(e, "get", t), i)) return o;
		if (/* @__PURE__ */ M(o)) {
			let e = a && C(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ Zt(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ Zt(o) : /* @__PURE__ */ Yt(o) : o;
	}
}, Dt = class extends Et {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && C(t);
		if (!this._isShallow) {
			let r = /* @__PURE__ */ tn(i);
			if (!/* @__PURE__ */ A(n) && !/* @__PURE__ */ tn(n) && (i = /* @__PURE__ */ j(i), n = /* @__PURE__ */ j(n)), !a && /* @__PURE__ */ M(i) && !/* @__PURE__ */ M(n)) return r ? (process.env.NODE_ENV !== "production" && Fe(`Set operation on key "${String(t)}" failed: target is readonly.`, e[t]), !0) : (i.value = n, !0);
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ M(e) ? e : r);
		return e === /* @__PURE__ */ j(r) && s && (o ? le(n, i) && dt(e, "set", t, n, i) : dt(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && dt(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && wt.has(t) || k(e, "has", t), n;
	}
	ownKeys(e) {
		return k(e, "iterate", d(e) ? "length" : ct), Reflect.ownKeys(e);
	}
}, Ot = class extends Et {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return process.env.NODE_ENV !== "production" && Fe(`Set operation on key "${String(t)}" failed: target is readonly.`, e), !0;
	}
	deleteProperty(e, t) {
		return process.env.NODE_ENV !== "production" && Fe(`Delete operation on key "${String(t)}" failed: target is readonly.`, e), !0;
	}
}, kt = /* @__PURE__ */ new Dt(), At = /* @__PURE__ */ new Ot(), jt = /* @__PURE__ */ new Dt(!0), Mt = /* @__PURE__ */ new Ot(!0), Nt = (e) => e, Pt = (e) => Reflect.getPrototypeOf(e);
function Ft(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ j(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? Nt : t ? on : an;
		return !t && k(a, "iterate", l ? lt : ct), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function It(e) {
	return function(...t) {
		if (process.env.NODE_ENV !== "production") {
			let n = t[0] ? `on key "${t[0]}" ` : "";
			Fe(`${se(e)} operation ${n}failed: target is readonly.`, /* @__PURE__ */ j(this));
		}
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Lt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ j(r), a = /* @__PURE__ */ j(n);
			e || (le(n, a) && k(i, "get", n), k(i, "get", a));
			let { has: o } = Pt(i), s = t ? Nt : e ? on : an;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && k(/* @__PURE__ */ j(t), "iterate", ct), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ j(n), i = /* @__PURE__ */ j(t);
			return e || (le(t, i) && k(r, "has", t), k(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ j(a), s = t ? Nt : e ? on : an;
			return !e && k(o, "iterate", ct), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: It("add"),
		set: It("set"),
		delete: It("delete"),
		clear: It("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ j(this), r = Pt(n), i = /* @__PURE__ */ j(e), a = !t && !/* @__PURE__ */ A(e) && !/* @__PURE__ */ tn(e) ? i : e;
			return r.has.call(n, a) || le(e, a) && r.has.call(n, e) || le(i, a) && r.has.call(n, i) || (n.add(a), dt(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ A(n) || /* @__PURE__ */ tn(n) || (n = /* @__PURE__ */ j(n));
			let r = /* @__PURE__ */ j(this), { has: i, get: a } = Pt(r), o = i.call(r, e);
			o ? process.env.NODE_ENV !== "production" && Ut(r, i, e) : (e = /* @__PURE__ */ j(e), o = i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? le(n, s) && dt(r, "set", e, n, s) : dt(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ j(this), { has: n, get: r } = Pt(t), i = n.call(t, e);
			i ? process.env.NODE_ENV !== "production" && Ut(t, n, e) : (e = /* @__PURE__ */ j(e), i = n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && dt(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ j(this), t = e.size !== 0, n = process.env.NODE_ENV === "production" ? void 0 : f(e) ? new Map(e) : new Set(e), r = e.clear();
			return t && dt(e, "clear", void 0, void 0, n), r;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Ft(r, e, t);
	}), n;
}
function Rt(e, t) {
	let n = Lt(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var zt = { get: /* @__PURE__ */ Rt(!1, !1) }, Bt = { get: /* @__PURE__ */ Rt(!1, !0) }, Vt = { get: /* @__PURE__ */ Rt(!0, !1) }, Ht = { get: /* @__PURE__ */ Rt(!0, !0) };
function Ut(e, t, n) {
	let r = /* @__PURE__ */ j(n);
	if (r !== n && t.call(e, r)) {
		let t = ee(e);
		Fe(`Reactive ${t} contains both the raw and reactive versions of the same object${t === "Map" ? " as keys" : ""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`);
	}
}
var Wt = /* @__PURE__ */ new WeakMap(), Gt = /* @__PURE__ */ new WeakMap(), Kt = /* @__PURE__ */ new WeakMap(), qt = /* @__PURE__ */ new WeakMap();
function Jt(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function Yt(e) {
	return /* @__PURE__ */ tn(e) ? e : $t(e, !1, kt, zt, Wt);
}
// @__NO_SIDE_EFFECTS__
function Xt(e) {
	return $t(e, !1, jt, Bt, Gt);
}
// @__NO_SIDE_EFFECTS__
function Zt(e) {
	return $t(e, !0, At, Vt, Kt);
}
// @__NO_SIDE_EFFECTS__
function Qt(e) {
	return $t(e, !0, Mt, Ht, qt);
}
function $t(e, t, n, r, i) {
	if (!v(e)) return process.env.NODE_ENV !== "production" && Fe(`value cannot be made ${t ? "readonly" : "reactive"}: ${String(e)}`), e;
	if (e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Jt(ee(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function en(e) {
	return /* @__PURE__ */ tn(e) ? /* @__PURE__ */ en(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function tn(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function A(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function nn(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function j(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ j(t) : e;
}
function rn(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && E(e, "__v_skip", !0), e;
}
var an = (e) => v(e) ? /* @__PURE__ */ Yt(e) : e, on = (e) => v(e) ? /* @__PURE__ */ Zt(e) : e;
// @__NO_SIDE_EFFECTS__
function M(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function sn(e) {
	return cn(e, !1);
}
function cn(e, t) {
	return /* @__PURE__ */ M(e) ? e : new ln(e, t);
}
var ln = class {
	constructor(e, t) {
		this.dep = new at(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ j(e), this._value = t ? e : an(e), this.__v_isShallow = t;
	}
	get value() {
		return process.env.NODE_ENV === "production" ? this.dep.track() : this.dep.track({
			target: this,
			type: "get",
			key: "value"
		}), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ A(e) || /* @__PURE__ */ tn(e);
		e = n ? e : /* @__PURE__ */ j(e), le(e, t) && (this._rawValue = e, this._value = n ? e : an(e), process.env.NODE_ENV === "production" ? this.dep.trigger() : this.dep.trigger({
			target: this,
			type: "set",
			key: "value",
			newValue: e,
			oldValue: t
		}));
	}
};
function un(e) {
	return /* @__PURE__ */ M(e) ? e.value : e;
}
var dn = {
	get: (e, t, n) => t === "__v_raw" ? e : un(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ M(i) && !/* @__PURE__ */ M(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function fn(e) {
	return /* @__PURE__ */ en(e) ? e : new Proxy(e, dn);
}
var pn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new at(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = rt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && O !== this) return Ue(this, !0), !0;
		process.env.NODE_ENV;
	}
	get value() {
		let e = process.env.NODE_ENV === "production" ? this.dep.track() : this.dep.track({
			target: this,
			type: "get",
			key: "value"
		});
		return Ye(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter ? this.setter(e) : process.env.NODE_ENV !== "production" && Fe("Write operation failed: computed value is readonly");
	}
};
// @__NO_SIDE_EFFECTS__
function mn(e, t, n = !1) {
	let r, i;
	h(e) ? r = e : (r = e.get, i = e.set);
	let a = new pn(r, i, n);
	return process.env.NODE_ENV !== "production" && t && !n && (a.onTrack = t.onTrack, a.onTrigger = t.onTrigger), a;
}
var hn = {}, gn = /* @__PURE__ */ new WeakMap(), _n = void 0;
function vn(e, t = !1, n = _n) {
	if (n) {
		let t = gn.get(n);
		t || gn.set(n, t = []), t.push(e);
	} else process.env.NODE_ENV !== "production" && !t && Fe("onWatcherCleanup() was called when there was no active watcher to associate with.");
}
function yn(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => {
		(i.onWarn || Fe)("Invalid watch source: ", e, "A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.");
	}, m = (e) => o ? e : /* @__PURE__ */ A(e) || o === !1 || o === 0 ? bn(e, 1) : bn(e), g, _, v, y, b = !1, x = !1;
	if (/* @__PURE__ */ M(e) ? (_ = () => e.value, b = /* @__PURE__ */ A(e)) : /* @__PURE__ */ en(e) ? (_ = () => m(e), b = !0) : d(e) ? (x = !0, b = e.some((e) => /* @__PURE__ */ en(e) || /* @__PURE__ */ A(e)), _ = () => e.map((e) => {
		if (/* @__PURE__ */ M(e)) return e.value;
		if (/* @__PURE__ */ en(e)) return m(e);
		if (h(e)) return f ? f(e, 2) : e();
		process.env.NODE_ENV !== "production" && p(e);
	})) : h(e) ? _ = n ? f ? () => f(e, 2) : e : () => {
		if (v) {
			et();
			try {
				v();
			} finally {
				tt();
			}
		}
		let t = _n;
		_n = g;
		try {
			return f ? f(e, 3, [y]) : e(y);
		} finally {
			_n = t;
		}
	} : (_ = r, process.env.NODE_ENV !== "production" && p(e)), n && o) {
		let e = _, t = o === !0 ? Infinity : o;
		_ = () => bn(e(), t);
	}
	let ee = Le(), S = () => {
		g.stop(), ee && ee.active && c(ee.effects, g);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			try {
				return e(...t);
			} finally {
				S();
			}
		};
	}
	let C = x ? Array(e.length).fill(hn) : hn, te = (e) => {
		if (g.flags & 1 && (g.dirty || e)) {
			if (n) {
				let t = g.run();
				if (e || o || b || (x ? t.some((e, t) => le(e, C[t])) : le(t, C))) {
					let e = _n;
					et();
					try {
						v && v(), _n = g;
						let e = [
							t,
							C === hn ? void 0 : x && C[0] === hn ? [] : C,
							y
						];
						C = t, f ? f(n, 3, e) : n(...e);
					} finally {
						_n = e, tt();
					}
				}
			} else g.run();
		}
	};
	return u && u(te), g = new ze(_), g.scheduler = l ? () => l(te, !1) : te, y = (e) => vn(e, !1, g), v = g.onStop = () => {
		let e = gn.get(g);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			gn.delete(g);
		}
	}, process.env.NODE_ENV !== "production" && (g.onTrack = i.onTrack, g.onTrigger = i.onTrigger), n ? a ? te(!0) : C = g.run() : l ? l(te.bind(null, !0), !0) : g.run(), S.pause = g.pause.bind(g), S.resume = g.resume.bind(g), S.stop = S, S;
}
function bn(e, t = Infinity, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ M(e)) bn(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) bn(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		bn(e, t, n);
	});
	else if (S(e)) {
		for (let r in e) bn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && bn(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var xn = [];
function Sn(e) {
	xn.push(e);
}
function Cn() {
	xn.pop();
}
var wn = !1;
function N(e, ...t) {
	if (wn) return;
	wn = !0, et();
	let n = xn.length ? xn[xn.length - 1].component : null, r = n && n.appContext.config.warnHandler, i = Tn();
	if (r) jn(r, n, 11, [
		e + t.map((e) => e.toString?.call(e) ?? JSON.stringify(e)).join(""),
		n && n.proxy,
		i.map(({ vnode: e }) => `at <${cs(n, e.type)}>`).join("\n"),
		i
	]);
	else {
		let n = [`[Vue warn]: ${e}`, ...t];
		i.length && n.push("\n", ...En(i)), console.warn(...n);
	}
	tt(), wn = !1;
}
function Tn() {
	let e = xn[xn.length - 1];
	if (!e) return [];
	let t = [];
	for (; e;) {
		let n = t[0];
		n && n.vnode === e ? n.recurseCount++ : t.push({
			vnode: e,
			recurseCount: 0
		});
		let r = e.component && e.component.parent;
		e = r && r.vnode;
	}
	return t;
}
function En(e) {
	let t = [];
	return e.forEach((e, n) => {
		t.push(...n === 0 ? [] : ["\n"], ...Dn(e));
	}), t;
}
function Dn({ vnode: e, recurseCount: t }) {
	let n = t > 0 ? `... (${t} recursive calls)` : "", r = e.component ? e.component.parent == null : !1, i = ` at <${cs(e.component, e.type, r)}`, a = ">" + n;
	return e.props ? [
		i,
		...On(e.props),
		a
	] : [i + a];
}
function On(e) {
	let t = [], n = Object.keys(e);
	return n.slice(0, 3).forEach((n) => {
		t.push(...kn(n, e[n]));
	}), n.length > 3 && t.push(" ..."), t;
}
function kn(e, t, n) {
	return g(t) ? (t = JSON.stringify(t), n ? t : [`${e}=${t}`]) : typeof t == "number" || typeof t == "boolean" || t == null ? n ? t : [`${e}=${t}`] : /* @__PURE__ */ M(t) ? (t = kn(e, /* @__PURE__ */ j(t.value), !0), n ? t : [
		`${e}=Ref<`,
		t,
		">"
	]) : h(t) ? [`${e}=fn${t.name ? `<${t.name}>` : ""}`] : (t = /* @__PURE__ */ j(t), n ? t : [`${e}=`, t]);
}
var An = {
	sp: "serverPrefetch hook",
	bc: "beforeCreate hook",
	c: "created hook",
	bm: "beforeMount hook",
	m: "mounted hook",
	bu: "beforeUpdate hook",
	u: "updated",
	bum: "beforeUnmount hook",
	um: "unmounted hook",
	a: "activated hook",
	da: "deactivated hook",
	ec: "errorCaptured hook",
	rtc: "renderTracked hook",
	rtg: "renderTriggered hook",
	0: "setup function",
	1: "render function",
	2: "watcher getter",
	3: "watcher callback",
	4: "watcher cleanup function",
	5: "native event handler",
	6: "component event handler",
	7: "vnode hook",
	8: "directive hook",
	9: "transition hook",
	10: "app errorHandler",
	11: "app warnHandler",
	12: "ref function",
	13: "async component loader",
	14: "scheduler flush",
	15: "component update",
	16: "app unmount cleanup function"
};
function jn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		Nn(e, t, n);
	}
}
function Mn(e, t, n, r) {
	if (h(e)) {
		let i = jn(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			Nn(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Mn(e[a], t, n, r));
		return i;
	}
	process.env.NODE_ENV !== "production" && N(`Invalid value type passed to callWithAsyncErrorHandling(): ${typeof e}`);
}
function Nn(e, n, r, i = !0, a = !1) {
	let o = n ? n.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: c } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, o = process.env.NODE_ENV === "production" ? `https://vuejs.org/error-reference/#runtime-${r}` : An[r];
		for (; t;) {
			let n = t.ec;
			if (n && !t.isUnmounted && (!a || t.scope.active)) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, o) === !1) return;
			}
			t = t.parent;
		}
		if (s) {
			et(), jn(s, null, 10, [
				e,
				i,
				o
			]), tt();
			return;
		}
	}
	Pn(e, r, o, i, c);
}
function Pn(e, t, n, r = !0, i = !1) {
	if (process.env.NODE_ENV !== "production") {
		let i = An[t];
		if (n && Sn(n), N(`Unhandled error${i ? ` during execution of ${i}` : ""}`), n && Cn(), r) throw e;
		console.error(e);
	} else if (i) throw e;
	else console.error(e);
}
var P = [], Fn = -1, In = [], Ln = null, Rn = 0, zn = /* @__PURE__ */ Promise.resolve(), Bn = null, Vn = 100;
function Hn(e) {
	let t = Bn || zn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Un(e) {
	let t = Fn + 1, n = P.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = P[r], a = Zn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Wn(e) {
	if (!(e.flags & 1)) {
		let t = Zn(e), n = P[P.length - 1];
		!n || !(e.flags & 2) && t >= Zn(n) ? P.push(e) : P.splice(Un(t), 0, e), e.flags |= 1, Gn();
	}
}
function Gn() {
	Bn ||= zn.then(Qn);
}
function Kn(e) {
	if (!d(e)) Ln && e.id === -1 ? Ln.splice(Rn + 1, 0, e) : e.flags & 1 || (In.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) In.push(e[t]);
	Gn();
}
function qn(e, t, n, r = Fn + 1) {
	for (process.env.NODE_ENV !== "production" && (n ||= /* @__PURE__ */ new Map()); r < P.length; r++) {
		let i = P[r];
		if (i && i.flags & 2) {
			if (e && i.id !== e.uid || t !== void 0 && !(i.id >= t) || process.env.NODE_ENV !== "production" && $n(n, i)) continue;
			P.splice(r, 1), r = e ? r - 1 : Fn, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
		}
	}
}
function Jn(e, t, n = 0) {
	if (In.length) {
		let r = In, i = 0;
		if (t) {
			r = [];
			for (let e = 0; e < In.length; e++) {
				let a = In[e];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? In[i++] = a : r.push(a);
			}
		}
		let a = [...new Set(r)].sort((e, t) => Zn(e) - Zn(t));
		if (In.length = i, Ln) {
			for (let e = 0; e < a.length; e++) Ln.push(a[e]);
			return;
		}
		for (Ln = a, process.env.NODE_ENV !== "production" && (e ||= /* @__PURE__ */ new Map()), Rn = 0; Rn < Ln.length; Rn++) {
			let t = Ln[Rn];
			process.env.NODE_ENV !== "production" && $n(e, t) || (t.flags & 4 && (t.flags &= -2), t.flags & 8 || t(), t.flags &= -2);
		}
		Ln = null, Rn = 0;
	}
}
var Yn = !1;
function Xn(e, t) {
	if (Yn) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(In);
	e(), Yn = !0;
	try {
		qn(void 0, t), Jn(void 0, n, t);
	} finally {
		Yn = !1;
	}
}
var Zn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function Qn(e) {
	process.env.NODE_ENV !== "production" && (e ||= /* @__PURE__ */ new Map());
	let t = process.env.NODE_ENV === "production" ? r : (t) => $n(e, t);
	try {
		for (Fn = 0; Fn < P.length; Fn++) {
			let e = P[Fn];
			if (e && !(e.flags & 8)) {
				if (process.env.NODE_ENV !== "production" && t(e)) continue;
				e.flags & 4 && (e.flags &= -2), jn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2);
			}
		}
	} finally {
		for (; Fn < P.length; Fn++) {
			let e = P[Fn];
			e && (e.flags &= -2);
		}
		Fn = -1, P.length = 0, Jn(e), Bn = null, (P.length || In.length) && Qn(e);
	}
}
function $n(e, t) {
	let n = e.get(t) || 0;
	if (n > Vn) {
		let e = t.i, n = e && ss(e.type);
		return Nn(`Maximum recursive updates exceeded${n ? ` in component <${n}>` : ""}. This means you have a reactive effect that is mutating its own dependencies and thus recursively triggering itself. Possible sources include component template, render function, updated hook or watcher source function.`, null, 10), !0;
	}
	return e.set(t, n + 1), !1;
}
var F = !1, er = (e) => {
	try {
		return F;
	} finally {
		F = e;
	}
}, tr = /* @__PURE__ */ new Map();
process.env.NODE_ENV !== "production" && (me().__VUE_HMR_RUNTIME__ = {
	createRecord: ur(ar),
	rerender: ur(sr),
	reload: ur(cr)
});
var nr = /* @__PURE__ */ new Map();
function rr(e) {
	let t = e.type.__hmrId, n = nr.get(t);
	n ||= (ar(t, e.type), nr.get(t)), n.instances.add(e);
}
function ir(e) {
	nr.get(e.type.__hmrId).instances.delete(e);
}
function ar(e, t) {
	return !nr.has(e) && (nr.set(e, {
		initialDef: or(t),
		instances: /* @__PURE__ */ new Set()
	}), !0);
}
function or(e) {
	return ls(e) ? e.__vccOpts : e;
}
function sr(e, t) {
	let n = nr.get(e);
	n && (n.initialDef.render = t, [...n.instances].forEach((e) => {
		t && (e.render = t, or(e.type).render = t), e.renderCache = [], F = !0, e.job.flags & 8 || e.update(), F = !1;
	}));
}
function cr(e, t) {
	let n = nr.get(e);
	if (!n) return;
	t = or(t), lr(n.initialDef, t);
	let i = [...n.instances];
	for (let e = 0; e < i.length; e++) {
		let a = i[e], o = or(a.type), s = tr.get(o);
		if (s || (o !== n.initialDef && lr(o, t), tr.set(o, s = /* @__PURE__ */ new Set())), s.add(a), a.appContext.propsCache.delete(a.type), a.appContext.emitsCache.delete(a.type), a.appContext.optionsCache.delete(a.type), a.ceReload) s.add(a), a.ceReload(t.styles), s.delete(a);
		else if (a.parent) {
			let e = () => {
				if (!a.scope.active) return;
				let t = a.asyncDep && !a.asyncResolved ? a : eo(a.parent);
				if (t) t.asyncDep.catch(r).then(() => {
					a.scope.active && (t.asyncResolved || !t.scope.active) && Wn(e);
				});
				else {
					s = tr.get(o), s || tr.set(o, s = /* @__PURE__ */ new Set()), s.add(a), F = !0;
					try {
						a.parent.update();
					} finally {
						F = !1, s.delete(a), Kn(() => tr.clear());
					}
				}
			};
			Wn(e);
		} else a.appContext.reload ? a.appContext.reload() : typeof window < "u" ? window.location.reload() : console.warn("[HMR] Root or manually mounted instance modified. Full reload required.");
		a.root.ce && a !== a.root && a.root.ce._removeChildStyle(o);
	}
	Kn(() => {
		tr.clear();
	});
}
function lr(e, t) {
	s(e, t);
	for (let n in e) n !== "__file" && !(n in t) && delete e[n];
}
function ur(e) {
	return (t, n) => {
		try {
			return e(t, n);
		} catch (e) {
			console.error(e), console.warn("[HMR] Something went wrong during Vue component hot-reload. Full reload required.");
		}
	};
}
var dr, fr = [], pr = !1;
function mr(e, ...t) {
	dr ? dr.emit(e, ...t) : pr || fr.push({
		event: e,
		args: t
	});
}
function hr(e, t) {
	dr = e, dr ? (dr.enabled = !0, fr.forEach(({ event: e, args: t }) => dr.emit(e, ...t)), fr = []) : typeof window < "u" && window.HTMLElement && !(window.navigator?.userAgent)?.includes("jsdom") ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((e) => {
		hr(e, t);
	}), setTimeout(() => {
		dr || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, pr = !0, fr = []);
	}, 3e3)) : (pr = !0, fr = []);
}
function gr(e, t) {
	mr("app:init", e, t, {
		Fragment: oo,
		Text: so,
		Comment: co,
		Static: lo
	});
}
function _r(e) {
	mr("app:unmount", e);
}
var vr = /* @__PURE__ */ Sr("component:added"), yr = /* @__PURE__ */ Sr("component:updated"), br = /* @__PURE__ */ Sr("component:removed"), xr = (e) => {
	dr && typeof dr.cleanupBuffer == "function" && !dr.cleanupBuffer(e) && br(e);
};
// @__NO_SIDE_EFFECTS__
function Sr(e) {
	return (t) => {
		mr(e, t.appContext.app, t.uid, t.parent ? t.parent.uid : void 0, t);
	};
}
var Cr = /* @__PURE__ */ Tr("perf:start"), wr = /* @__PURE__ */ Tr("perf:end");
function Tr(e) {
	return (t, n, r) => {
		mr(e, t.appContext.app, t.uid, t, n, r);
	};
}
function Er(e, t, n) {
	mr("component:emit", e.appContext.app, e, t, n);
}
var Dr = null, Or = null;
function kr(e) {
	let t = Dr;
	return Dr = e, Or = e && e.type.__scopeId || null, t;
}
function Ar(e, t = Dr, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && ho(-1);
		let i = kr(t), a = uo.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = uo.length; e > a; e--) po();
			kr(i), r._d && ho(1);
		}
		return process.env.NODE_ENV !== "production" && yr(t), o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function jr(e) {
	ne(e) && N("Do not use built-in directive ids as custom directive id: " + e);
}
function Mr(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let c = 0; c < a.length; c++) {
		let l = a[c];
		o ? l.oldValue = o[c].value : r === "mounted" && l.oldValue !== void 0 && (l = s({}, l, { oldValue: void 0 }));
		let u = l.dir[r];
		u && (et(), Mn(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), tt());
	}
}
function Nr(e, t) {
	if (process.env.NODE_ENV !== "production" && (!z || z.isMounted) && N("provide() can only be used inside setup()."), z) {
		let n = z.provides, r = z.parent && z.parent.provides;
		r === n && (n = z.provides = Object.create(r)), n[e] = t;
	}
}
function Pr(e, t, n = !1) {
	let r = Bo();
	if (r || Yi) {
		let i = Yi ? Yi._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
		process.env.NODE_ENV !== "production" && N(`injection "${String(e)}" not found.`);
	} else process.env.NODE_ENV !== "production" && N("inject() can only be used inside setup() or functional components.");
}
var Fr = /* @__PURE__ */ Symbol.for("v-scx"), Ir = () => {
	{
		let e = Pr(Fr);
		return e || process.env.NODE_ENV !== "production" && N("Server rendering context not provided. Make sure to only call useSSRContext() conditionally in the server build."), e;
	}
};
function Lr(e, t, n) {
	return process.env.NODE_ENV !== "production" && !h(t) && N("`watch(fn, options?)` signature has been moved to a separate API. Use `watchEffect(fn, options?)` instead. `watch` now only supports `watch(source, cb, options?) signature."), Rr(e, t, n);
}
function Rr(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i;
	process.env.NODE_ENV !== "production" && !n && (a !== void 0 && N("watch() \"immediate\" option is only respected when using the watch(source, callback, options?) signature."), o !== void 0 && N("watch() \"deep\" option is only respected when using the watch(source, callback, options?) signature."), l !== void 0 && N("watch() \"once\" option is only respected when using the watch(source, callback, options?) signature."));
	let u = s({}, i);
	process.env.NODE_ENV !== "production" && (u.onWarn = N);
	let d = n && a || !n && c !== "post", f;
	if (Jo) {
		if (c === "sync") {
			let e = Ir();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = z;
	u.call = (e, t, n) => Mn(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, L(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : Wn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = yn(e, n, u);
	return Jo && (f ? f.push(h) : d && h()), h;
}
function zr(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? Br(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = Uo(this), s = Rr(i, a.bind(r), n);
	return o(), s;
}
function Br(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Vr = /* @__PURE__ */ Symbol("_vte"), Hr = (e) => e.__isTeleport, Ur = /* @__PURE__ */ Symbol("_leaveCb");
function Wr(e) {
	let t = e[0];
	if (e.length > 1) {
		let n = !1;
		for (let r of e) if (r.type !== co) {
			if (process.env.NODE_ENV !== "production" && n) {
				N("<transition> can only be used on a single element or component. Use <transition-group> for lists.");
				break;
			}
			if (t = r, n = !0, process.env.NODE_ENV === "production") break;
		}
	}
	return t;
}
function Gr(e) {
	if (!ni(e)) return Hr(e.type) && e.children ? Wr(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function Kr(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Kr(Hr(n.type) && Gr(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && Kr(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === oo && d(e.children)) {
		let n = aa(e.children, !1);
		n && Kr(n, t);
	}
}
function qr(e) {
	if (e.component) return qr(e.component.subTree);
	if (e.type === oo) {
		let t = d(e.children) && aa(e.children, !1);
		return t ? qr(t) : void 0;
	}
	if (e.type !== co) return e;
}
// @__NO_SIDE_EFFECTS__
function Jr(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function Yr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
var Xr = /* @__PURE__ */ new WeakSet();
function Zr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Qr = /* @__PURE__ */ new WeakMap();
function $r(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => $r(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (ti(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && $r(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? is(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e;
	if (process.env.NODE_ENV !== "production" && !f) {
		N("Missing ref owner context. ref cannot be used on hoisted vnodes. A vnode with ref must be created inside the render function.");
		return;
	}
	let m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ j(v), b = v === t ? i : (e) => process.env.NODE_ENV !== "production" && (u(y, e) && !/* @__PURE__ */ M(y[e]) && N(`Template ref "${e}" used on a non-ref value. It will not work in the production build.`), Xr.has(y[e])) || Zr(_, e) ? !1 : u(y, e), x = (e, t) => !(process.env.NODE_ENV !== "production" && Xr.has(e) || t && Zr(_, t));
	if (m != null && m !== p) {
		if (ei(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ M(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) jn(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ M(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n ? (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l)) : process.env.NODE_ENV !== "production" && N("Invalid template ref type:", p, `(${typeof p})`);
			};
			if (l) {
				let t = () => {
					i(), Qr.delete(e);
				};
				t.id = -1, Qr.set(e, t), L(t, r);
			} else ei(e), i();
		} else process.env.NODE_ENV !== "production" && N("Invalid template ref type:", p, `(${typeof p})`);
	}
}
function ei(e) {
	let t = Qr.get(e);
	t && (t.flags |= 8, Qr.delete(e));
}
me().requestIdleCallback, me().cancelIdleCallback;
var ti = (e) => !!e.type.__asyncLoader, ni = (e) => e.type.__isKeepAlive;
function ri(e, t) {
	ai(e, "a", t);
}
function ii(e, t) {
	ai(e, "da", t);
}
function ai(e, t, n = z) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (si(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) ni(e.parent.vnode) && oi(r, t, n, e), e = e.parent;
	}
}
function oi(e, t, n, r) {
	let i = si(t, e, r, !0), a = si("um", () => c(r[t], i), n);
	a.flags = 16;
}
function si(e, t, n = z, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			et();
			let i = Uo(n), a = Mn(t, n, e, r);
			return i(), tt(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
	process.env.NODE_ENV !== "production" && N(`${ce(An[e].replace(/ hook$/, ""))} is called when there is no active component instance to be associated with. Lifecycle injection APIs can only be used during execution of setup(). If you are using async setup(), make sure to register lifecycle hooks before the first await statement.`);
}
var ci = (e) => (t, n = z) => {
	Jo && e !== "sp" || si(e, (...e) => t(...e), n);
}, li = ci("bm"), ui = ci("m"), di = ci("bu"), fi = ci("u"), pi = ci("bum"), mi = ci("um"), hi = ci("sp"), gi = ci("rtg"), _i = ci("rtc");
function vi(e, t = z) {
	si("ec", e, t);
}
var yi = /* @__PURE__ */ Symbol.for("v-ndc"), bi = (e) => e ? qo(e) ? is(e) : bi(e.parent) : null, xi = (e) => {
	let t = !1;
	for (;;) {
		if (e.patchFlag > 0 && e.patchFlag & 2048) {
			let n = aa(e.children);
			if (!n) return;
			e = n, t = !0;
			continue;
		}
		let n = e.component;
		if (n && n.subTree) {
			e = n.subTree;
			continue;
		}
		let r = e.suspense;
		if (r && r.activeBranch) e = r.activeBranch;
		else return t ? e.el : void 0;
	}
}, Si = (e) => {
	let t = e.subTree && xi(e.subTree);
	return t === void 0 ? e.vnode.el : t;
}, Ci = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => process.env.NODE_ENV === "production" ? e.vnode.el : Si(e),
	$data: (e) => e.data,
	$props: (e) => process.env.NODE_ENV === "production" ? e.props : /* @__PURE__ */ Qt(e.props),
	$attrs: (e) => process.env.NODE_ENV === "production" ? e.attrs : /* @__PURE__ */ Qt(e.attrs),
	$slots: (e) => process.env.NODE_ENV === "production" ? e.slots : /* @__PURE__ */ Qt(e.slots),
	$refs: (e) => process.env.NODE_ENV === "production" ? e.refs : /* @__PURE__ */ Qt(e.refs),
	$parent: (e) => bi(e.parent),
	$root: (e) => bi(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Li(e),
	$forceUpdate: (e) => e.f ||= () => {
		Wn(e.update);
	},
	$nextTick: (e) => e.n ||= Hn.bind(e.proxy),
	$watch: (e) => zr.bind(e)
}), wi = (e) => e === "_" || e === "$", Ti = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), Ei = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (process.env.NODE_ENV !== "production" && n === "__isVue") return !0;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (Ti(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else Mi && (s[n] = 0);
		}
		let d = Ci[n], f, p;
		if (d) return n === "$attrs" ? (k(e.attrs, "get", ""), process.env.NODE_ENV !== "production" && na()) : process.env.NODE_ENV !== "production" && n === "$slots" && k(e, "get", n), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
		process.env.NODE_ENV !== "production" && Dr && (!g(n) || n.indexOf("__v") !== 0) && (a !== t && wi(n[0]) && u(a, n) ? N(`Property ${JSON.stringify(n)} must be accessed via $data because it starts with a reserved character ("$" or "_") and is not proxied on the render context.`) : e === Dr && N(`Property ${JSON.stringify(n)} was accessed during render but is not defined on instance.`));
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return Ti(a, n) ? (a[n] = r, !0) : process.env.NODE_ENV !== "production" && a.__isScriptSetup && u(a, n) ? (N(`Cannot mutate <script setup> binding "${n}" from Options API.`), !1) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) ? (process.env.NODE_ENV !== "production" && N(`Attempting to mutate prop "${n}". Props are readonly.`), !1) : n[0] === "$" && n.slice(1) in e ? (process.env.NODE_ENV !== "production" && N(`Attempting to mutate public property "${n}". Properties starting with $ are reserved and readonly.`), !1) : (process.env.NODE_ENV !== "production" && n in e.appContext.config.globalProperties ? Object.defineProperty(o, n, {
			enumerable: !0,
			configurable: !0,
			value: r
		}) : o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || Ti(n, c) || u(o, c) || u(i, c) || u(Ci, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
process.env.NODE_ENV !== "production" && (Ei.ownKeys = (e) => (N("Avoid app logic that relies on enumerating keys on a component instance. The keys will be empty in production mode to avoid performance overhead."), Reflect.ownKeys(e)));
function Di(e) {
	let t = {};
	return Object.defineProperty(t, "_", {
		configurable: !0,
		enumerable: !1,
		get: () => e
	}), Object.keys(Ci).forEach((n) => {
		Object.defineProperty(t, n, {
			configurable: !0,
			enumerable: !1,
			get: () => Ci[n](e),
			set: r
		});
	}), t;
}
function Oi(e) {
	let { ctx: t, propsOptions: [n] } = e;
	n && Object.keys(n).forEach((n) => {
		Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => e.props[n],
			set: r
		});
	});
}
function ki(e) {
	let { ctx: t, setupState: n } = e;
	Object.keys(/* @__PURE__ */ j(n)).forEach((e) => {
		if (!n.__isScriptSetup) {
			if (wi(e[0])) {
				N(`setup() return property ${JSON.stringify(e)} should not start with "$" or "_" which are reserved prefixes for Vue internals.`);
				return;
			}
			Object.defineProperty(t, e, {
				enumerable: !0,
				configurable: !0,
				get: () => n[e],
				set: r
			});
		}
	});
}
function Ai(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function ji() {
	let e = /* @__PURE__ */ Object.create(null);
	return (t, n) => {
		e[n] ? N(`${t} property "${n}" is already defined in ${e[n]}.`) : e[n] = t;
	};
}
var Mi = !0;
function Ni(e) {
	let t = Li(e), n = e.proxy, i = e.ctx;
	Mi = !1, t.beforeCreate && Fi(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: b, deactivated: x, beforeDestroy: ee, beforeUnmount: S, destroyed: C, unmounted: te, render: ne, renderTracked: re, renderTriggered: ie, errorCaptured: ae, serverPrefetch: w, expose: oe, inheritAttrs: T, components: se, directives: ce, filters: le } = t, ue = process.env.NODE_ENV === "production" ? null : ji();
	if (process.env.NODE_ENV !== "production") {
		let [t] = e.propsOptions;
		if (t) for (let e in t) ue("Props", e);
	}
	if (u && Pi(u, i, ue), s) for (let e in s) {
		let t = s[e];
		h(t) ? (process.env.NODE_ENV === "production" ? i[e] = t.bind(n) : Object.defineProperty(i, e, {
			value: t.bind(n),
			configurable: !0,
			enumerable: !0,
			writable: !0
		}), process.env.NODE_ENV !== "production" && ue("Methods", e)) : process.env.NODE_ENV !== "production" && N(`Method "${e}" has type "${typeof t}" in the component definition. Did you reference the function correctly?`);
	}
	if (a) {
		process.env.NODE_ENV !== "production" && !h(a) && N("The data option must be a function. Plain object usage is no longer supported.");
		let t = a.call(n, n);
		if (process.env.NODE_ENV !== "production" && y(t) && N("data() returned a Promise - note data() cannot be async; If you intend to perform data fetching before component renders, use async setup() + <Suspense>."), !v(t)) process.env.NODE_ENV !== "production" && N("data() should return an object.");
		else if (e.data = /* @__PURE__ */ Yt(t), process.env.NODE_ENV !== "production") for (let e in t) ue("Data", e), wi(e[0]) || Object.defineProperty(i, e, {
			configurable: !0,
			enumerable: !0,
			get: () => t[e],
			set: r
		});
	}
	if (Mi = !0, o) for (let e in o) {
		let t = o[e], a = h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r;
		process.env.NODE_ENV !== "production" && a === r && N(`Computed property "${e}" has no getter.`);
		let s = us({
			get: a,
			set: !h(t) && h(t.set) ? t.set.bind(n) : process.env.NODE_ENV === "production" ? r : () => {
				N(`Write operation failed: computed property "${e}" is readonly.`);
			}
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => s.value,
			set: (e) => s.value = e
		}), process.env.NODE_ENV !== "production" && ue("Computed", e);
	}
	if (c) for (let e in c) Ii(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			Nr(t, e[t]);
		});
	}
	f && Fi(f, e, "c");
	function E(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (E(li, p), E(ui, m), E(di, g), E(fi, _), E(ri, b), E(ii, x), E(vi, ae), E(_i, re), E(gi, ie), E(pi, S), E(mi, te), E(hi, w), d(oe)) {
		if (oe.length) {
			let t = e.exposed ||= {};
			oe.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	ne && e.render === r && (e.render = ne), T != null && (e.inheritAttrs = T), se && (e.components = se), ce && (e.directives = ce), w && Yr(e);
}
function Pi(e, t, n = r) {
	d(e) && (e = Hi(e));
	for (let r in e) {
		let i = e[r], a;
		a = v(i) ? "default" in i ? Pr(i.from || r, i.default, !0) : Pr(i.from || r) : Pr(i), /* @__PURE__ */ M(a) ? Object.defineProperty(t, r, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		}) : t[r] = a, process.env.NODE_ENV !== "production" && n("Inject", r);
	}
}
function Fi(e, t, n) {
	Mn(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Ii(e, t, n, r) {
	let i = r.includes(".") ? Br(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) ? Lr(i, n) : process.env.NODE_ENV !== "production" && N(`Invalid watch handler specified by key "${e}"`, n);
	} else if (h(e)) Lr(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => Ii(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) ? Lr(i, r, e) : process.env.NODE_ENV !== "production" && N(`Invalid watch handler specified by key "${e.handler}"`, r);
		}
	} else process.env.NODE_ENV !== "production" && N(`Invalid watch option: "${r}"`, e);
}
function Li(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Ri(c, e, o, !0)), Ri(c, t, o)), v(t) && a.set(t, c), c;
}
function Ri(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Ri(e, a, n, !0), i && i.forEach((t) => Ri(e, t, n, !0));
	for (let i in t) if (r && i === "expose") process.env.NODE_ENV !== "production" && N("\"expose\" option is ignored when declared in mixins or extends. It should only be declared in the base component itself.");
	else {
		let r = zi[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var zi = {
	data: Bi,
	props: Wi,
	emits: Wi,
	methods: Ui,
	computed: Ui,
	beforeCreate: I,
	created: I,
	beforeMount: I,
	mounted: I,
	beforeUpdate: I,
	updated: I,
	beforeDestroy: I,
	beforeUnmount: I,
	destroyed: I,
	unmounted: I,
	activated: I,
	deactivated: I,
	errorCaptured: I,
	serverPrefetch: I,
	components: Ui,
	directives: Ui,
	watch: Gi,
	provide: Bi,
	inject: Vi
};
function Bi(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function Vi(e, t) {
	return Ui(Hi(e), Hi(t));
}
function Hi(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function I(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Ui(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Wi(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), Ai(e), Ai(t ?? {})) : t;
}
function Gi(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = I(e[r], t[r]);
	return n;
}
function Ki() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var qi = 0;
function Ji(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (process.env.NODE_ENV !== "production" && N("root props passed to app.mount() must be an object."), r = null);
		let i = Ki(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: qi++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: fs,
			get config() {
				return i.config;
			},
			set config(e) {
				process.env.NODE_ENV !== "production" && N("app.config cannot be replaced. Modify individual options instead.");
			},
			use(e, ...t) {
				return a.has(e) ? process.env.NODE_ENV !== "production" && N("Plugin has already been applied to target app.") : e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) ? (a.add(e), e(l, ...t)) : process.env.NODE_ENV !== "production" && N("A plugin must either be a function or an object with an \"install\" function."), l;
			},
			mixin(e) {
				return i.mixins.includes(e) ? process.env.NODE_ENV !== "production" && N("Mixin has already been applied to target app" + (e.name ? `: ${e.name}` : "")) : i.mixins.push(e), l;
			},
			component(e, t) {
				return process.env.NODE_ENV !== "production" && Ko(e, i.config), t ? (process.env.NODE_ENV !== "production" && i.components[e] && N(`Component "${e}" has already been registered in target app.`), i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return process.env.NODE_ENV !== "production" && jr(e), t ? (process.env.NODE_ENV !== "production" && i.directives[e] && N(`Directive "${e}" has already been registered in target app.`), i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (c) process.env.NODE_ENV !== "production" && N("App has already been mounted.\nIf you want to remount the same app, move your app creation logic into a factory function and create fresh app instances for each mount - e.g. `const createMyApp = () => createApp(App)`");
				else {
					process.env.NODE_ENV !== "production" && a.__vue_app__ && N("There is already an app instance mounted on the host container.\n If you want to mount another app on the same host container, you need to unmount the previous app by calling `app.unmount()` first.");
					let u = l._ceVNode || To(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), process.env.NODE_ENV !== "production" && (i.reload = () => {
						let t = Oo(u);
						t.el = null, e(t, a, s);
					}), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, process.env.NODE_ENV !== "production" && (l._instance = u.component, gr(l, fs)), is(u.component);
				}
			},
			onUnmount(e) {
				process.env.NODE_ENV !== "production" && typeof e != "function" && N(`Expected function as first argument to app.onUnmount(), but got ${typeof e}`), o.push(e);
			},
			unmount() {
				c ? (Mn(o, l._instance, 16), e(null, l._container), process.env.NODE_ENV !== "production" && (l._instance = null, _r(l)), delete l._container.__vue_app__) : process.env.NODE_ENV !== "production" && N("Cannot unmount an app that is not mounted.");
			},
			provide(e, t) {
				return process.env.NODE_ENV !== "production" && e in i.provides && (u(i.provides, e) ? N(`App already provides property with key "${String(e)}". It will be overwritten with the new value.`) : N(`App already provides property with key "${String(e)}" inherited from its parent element. It will be overwritten with the new value.`)), i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Yi;
				Yi = l;
				try {
					return e();
				} finally {
					Yi = t;
				}
			}
		};
		return l;
	};
}
var Yi = null, Xi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${w(t)}Modifiers`] || e[`${T(t)}Modifiers`];
function Zi(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t;
	if (process.env.NODE_ENV !== "production") {
		let { emitsOptions: t, propsOptions: [i] } = e;
		if (t) {
			if (!(n in t)) i && ce(w(n)) in i || N(`Component emitted event "${n}" but it is neither declared in the emits option nor as an "${ce(w(n))}" prop.`);
			else {
				let e = t[n];
				h(e) && (e(...r) || N(`Invalid event arguments: event validation failed for event "${n}".`));
			}
		}
	}
	let a = r, o = n.startsWith("update:"), s = o && Xi(i, n.slice(7));
	if (s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(de))), process.env.NODE_ENV !== "production" && Er(e, n, a), process.env.NODE_ENV !== "production") {
		let t = n.toLowerCase();
		t !== n && i[ce(t)] && N(`Event "${t}" is emitted in component ${cs(e, e.type)} but the handler is registered for "${n}". Note that HTML attributes are case-insensitive and you cannot use v-on to listen to camelCase events when using in-DOM templates. You should probably use "${T(n)}" instead of "${n}".`);
	}
	let c, l = i[c = ce(n)] || i[c = ce(w(n))];
	!l && o && (l = i[c = ce(T(n))]), l && Mn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, Mn(u, e, 6, a);
	}
}
var Qi = /* @__PURE__ */ new WeakMap();
function $i(e, t, n = !1) {
	let r = n ? Qi : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = $i(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function ea(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, T(t)) || u(e, t));
}
var ta = !1;
function na() {
	ta = !0;
}
function ra(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [s], slots: c, attrs: l, emit: u, render: d, renderCache: f, props: p, data: m, setupState: h, ctx: g, inheritAttrs: _ } = e, v = kr(e), y, b;
	process.env.NODE_ENV !== "production" && (ta = !1);
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = process.env.NODE_ENV !== "production" && h.__isScriptSetup ? new Proxy(e, { get(e, t, n) {
				return N(`Property '${String(t)}' was accessed via 'this'. Avoid using 'this' in templates.`), Reflect.get(e, t, n);
			} }) : e;
			y = jo(d.call(t, e, f, process.env.NODE_ENV === "production" ? p : /* @__PURE__ */ Qt(p), h, m, g)), b = l;
		} else {
			let e = t;
			process.env.NODE_ENV !== "production" && l === p && na(), y = jo(e.length > 1 ? e(process.env.NODE_ENV === "production" ? p : /* @__PURE__ */ Qt(p), process.env.NODE_ENV === "production" ? {
				attrs: l,
				slots: c,
				emit: u
			} : {
				get attrs() {
					return na(), /* @__PURE__ */ Qt(l);
				},
				slots: c,
				emit: u
			}) : e(process.env.NODE_ENV === "production" ? p : /* @__PURE__ */ Qt(p), null)), b = t.props ? l : oa(l);
		}
	} catch (t) {
		uo.length = 0, Nn(t, e, 1), y = To(co);
	}
	let x = y, ee;
	if (process.env.NODE_ENV !== "production" && y.patchFlag > 0 && y.patchFlag & 2048 && ([x, ee] = ia(y)), b && _ !== !1) {
		let e = Object.keys(b), { shapeFlag: t } = x;
		if (e.length) {
			if (t & 7) s && e.some(o) && (b = sa(b, s)), x = Oo(x, b, !1, !0);
			else if (process.env.NODE_ENV !== "production" && !ta && x.type !== co) {
				let e = Object.keys(l), t = [], n = [];
				for (let r = 0, i = e.length; r < i; r++) {
					let i = e[r];
					a(i) ? o(i) || t.push(i[2].toLowerCase() + i.slice(3)) : n.push(i);
				}
				n.length && N(`Extraneous non-props attributes (${n.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.`), t.length && N(`Extraneous non-emits event listeners (${t.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text root nodes. If the listener is intended to be a component custom event listener only, declare it using the "emits" option.`);
			}
		}
	}
	if (n.dirs && (process.env.NODE_ENV !== "production" && !ca(x) && N("Runtime directive used on component with non-element root node. The directives will not function as intended."), x = Oo(x, null, !1, !0), x.dirs = x.dirs ? x.dirs.concat(n.dirs) : n.dirs), n.transition) {
		let e = Hr(x.type) && Gr(x) || x;
		process.env.NODE_ENV !== "production" && !ca(e) && N("Component inside <Transition> renders non-element root node that cannot be animated."), Kr(e, n.transition);
	}
	return process.env.NODE_ENV !== "production" && ee ? ee(x) : y = x, kr(v), y;
}
var ia = (e) => {
	let t = e.children, n = e.dynamicChildren, r = aa(t, !1);
	if (!r) return [e, void 0];
	if (process.env.NODE_ENV !== "production" && r.patchFlag > 0 && r.patchFlag & 2048) return ia(r);
	let i = t.indexOf(r), a = n ? n.indexOf(r) : -1;
	return [jo(r), (r) => {
		t[i] = r, n && (a > -1 ? n[a] = r : r.patchFlag > 0 && (e.dynamicChildren = [...n, r]));
	}];
};
function aa(e, t = !0) {
	let n;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (vo(i)) {
			if (i.type !== co || i.children === "v-if") {
				if (n) return;
				if (n = i, process.env.NODE_ENV !== "production" && t && n.patchFlag > 0 && n.patchFlag & 2048) return aa(n.children);
			}
		} else return;
	}
	return n;
}
var oa = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, sa = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
}, ca = (e) => e.shapeFlag & 7 || e.type === co;
function la(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (process.env.NODE_ENV !== "production" && (i || s) && F || t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? ua(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (da(o, r, n) && !ea(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || ua(r, o, l) : !!o;
	return !1;
}
function ua(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || da(t, e, a) && !ea(n, a)) return !0;
	}
	return !1;
}
function da(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !Ne(r, i) : r !== i;
}
function fa({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var pa = {}, ma = () => Object.create(pa), ha = (e) => Object.getPrototypeOf(e) === pa;
function ga(e, t, n, r = !1) {
	let i = {}, a = ma();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), ya(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	process.env.NODE_ENV !== "production" && Ta(t || {}, i, e), e.props = n ? r ? i : /* @__PURE__ */ Xt(i) : e.type.props ? i : a, e.attrs = a;
}
function _a(e) {
	for (; e;) {
		if (e.type.__hmrId) return !0;
		e = e.parent;
	}
}
function va(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ j(i), [c] = e.propsOptions, l = !1;
	if (!(process.env.NODE_ENV !== "production" && _a(e)) && (r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (ea(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = w(o);
						i[t] = ba(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		ya(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = T(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = ba(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && dt(e.attrs, "set", ""), process.env.NODE_ENV !== "production" && Ta(t || {}, i, e);
}
function ya(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (te(t)) continue;
		let l = n[t], d;
		a && u(a, d = w(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : ea(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ j(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = ba(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function ba(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Uo(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === T(n)) && (r = !0));
	}
	return r;
}
var xa = /* @__PURE__ */ new WeakMap();
function Sa(e, r, i = !1) {
	let a = i ? xa : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = Sa(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		process.env.NODE_ENV !== "production" && !g(c[e]) && N("props must be strings when using array syntax.", c[e]);
		let n = w(c[e]);
		Ca(n) && (l[n] = t);
	}
	else if (c) {
		process.env.NODE_ENV !== "production" && !v(c) && N("invalid props options", c);
		for (let e in c) {
			let t = w(e);
			if (Ca(t)) {
				let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
				if (d(i)) for (let e = 0; e < i.length; ++e) {
					let t = i[e], n = h(t) && t.name;
					if (n === "Boolean") {
						a = !0;
						break;
					}
					n === "String" && (o = !1);
				}
				else a = h(i) && i.name === "Boolean";
				r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
			}
		}
	}
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function Ca(e) {
	return e[0] !== "$" && !te(e) || (process.env.NODE_ENV !== "production" && N(`Invalid prop name: "${e}" is a reserved property.`), !1);
}
function wa(e) {
	return e === null ? "null" : typeof e == "function" ? e.name || "" : typeof e == "object" && e.constructor && e.constructor.name || "";
}
function Ta(e, t, n) {
	let r = /* @__PURE__ */ j(t), i = n.propsOptions[0], a = Object.keys(e).map((e) => w(e));
	for (let e in i) {
		let t = i[e];
		t != null && Ea(e, r[e], t, process.env.NODE_ENV === "production" ? r : /* @__PURE__ */ Qt(r), !a.includes(e));
	}
}
function Ea(e, t, n, r, i) {
	let { type: a, required: o, validator: s, skipCheck: c } = n;
	if (o && i) N("Missing required prop: \"" + e + "\"");
	else if (t != null || o) {
		if (a != null && a !== !0 && !c) {
			let n = !1, r = d(a) ? a : [a], i = [];
			for (let e = 0; e < r.length && !n; e++) {
				let { valid: a, expectedType: o } = Oa(t, r[e]);
				i.push(o || ""), n = a;
			}
			if (!n) {
				N(ka(e, t, i));
				return;
			}
		}
		s && !s(t, r) && N("Invalid prop: custom validator check failed for prop \"" + e + "\".");
	}
}
var Da = /* @__PURE__ */ e("String,Number,Boolean,Function,Symbol,BigInt");
function Oa(e, t) {
	let n, r = wa(t);
	if (r === "null") n = e === null;
	else if (Da(r)) {
		let i = typeof e;
		n = i === r.toLowerCase(), !n && i === "object" && (n = e instanceof t);
	} else n = r === "Object" ? v(e) : r === "Array" ? d(e) : e instanceof t;
	return {
		valid: n,
		expectedType: r
	};
}
function ka(e, t, n) {
	if (n.length === 0) return `Prop type [] for prop "${e}" won't match anything. Did you mean to use type Array instead?`;
	let r = `Invalid prop: type check failed for prop "${e}". Expected ${n.map(se).join(" | ")}`, i = n[0], a = ee(t), o = Aa(t, i), s = Aa(t, a);
	return n.length === 1 && ja(i) && Ma(i, a) && (r += ` with value ${o}`), r += `, got ${a} `, ja(a) && (r += `with value ${s}.`), r;
}
function Aa(e, t) {
	return _(e) ? e.toString() : t === "String" ? `"${e}"` : t === "Number" ? `${Number(e)}` : `${e}`;
}
function ja(e) {
	return [
		"string",
		"number",
		"boolean"
	].some((t) => e.toLowerCase() === t);
}
function Ma(...e) {
	return e.every((e) => {
		let t = e.toLowerCase();
		return t !== "boolean" && t !== "symbol";
	});
}
var Na = (e) => e === "_" || e === "_ctx" || e === "$stable", Pa = (e) => d(e) ? e.map(jo) : [jo(e)], Fa = (e, t, n) => {
	if (t._n) return t;
	let r = Ar((...r) => (process.env.NODE_ENV !== "production" && z && !(n === null && Dr) && !(n && n.root !== z.root) && N(`Slot "${e}" invoked outside of the render function: this will not track dependencies used in the slot. Invoke the slot function inside the render function instead.`), Pa(t(...r))), n);
	return r._c = !1, r;
}, Ia = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Na(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = Fa(n, i, r);
		else if (i != null) {
			process.env.NODE_ENV !== "production" && N(`Non-function value encountered for slot "${n}". Prefer function slots for better performance.`);
			let e = Pa(i);
			t[n] = () => e;
		}
	}
}, La = (e, t) => {
	process.env.NODE_ENV !== "production" && !ni(e.vnode) && N("Non-function value encountered for default slot. Prefer function slots for better performance.");
	let n = Pa(t);
	e.slots.default = () => n;
}, Ra = (e, t, n) => {
	for (let r in t) (n || !Na(r)) && (e[r] = t[r]);
}, za = (e, t, n) => {
	let r = e.slots = ma();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Ra(r, t, n), n && E(r, "_", e, !0)) : Ia(t, r);
	} else t && La(e, t);
}, Ba = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let t = n._;
		t ? process.env.NODE_ENV !== "production" && F ? (Ra(a, n, r), dt(e, "set", "$slots")) : r && t === 1 ? o = !1 : Ra(a, n, r) : (o = !n.$stable, Ia(n, a)), s = n;
	} else n && (La(e, n), s = { default: 1 });
	if (o) for (let e in a) !Na(e) && s[e] == null && delete a[e];
}, Va, Ha;
function Ua(e, t) {
	e.appContext.config.performance && Ga() && Ha.mark(`vue-${t}-${e.uid}`), process.env.NODE_ENV !== "production" && Cr(e, t, Ga() ? Ha.now() : Date.now());
}
function Wa(e, t) {
	if (e.appContext.config.performance && Ga()) {
		let n = `vue-${t}-${e.uid}`, r = n + ":end", i = `<${cs(e, e.type)}> ${t}`;
		Ha.mark(r), Ha.measure(i, n, r), Ha.clearMeasures(i), Ha.clearMarks(n), Ha.clearMarks(r);
	}
	process.env.NODE_ENV !== "production" && wr(e, t, Ga() ? Ha.now() : Date.now());
}
function Ga() {
	return Va === void 0 && (typeof window < "u" && window.performance ? (Va = !0, Ha = window.performance) : Va = !1), Va;
}
function Ka() {
	let e = [];
	if (process.env.NODE_ENV !== "production" && e.length) {
		let t = e.length > 1;
		console.warn(`Feature flag${t ? "s" : ""} ${e.join(", ")} ${t ? "are" : "is"} not explicitly defined. You are running the esm-bundler build of Vue, which expects these compile-time feature flags to be globally injected via the bundler config in order to get better tree-shaking in the production bundle.

For more details, see https://link.vuejs.org/feature-flags.`);
	}
}
var L = ao;
function qa(e) {
	return Ja(e);
}
function Ja(e, i) {
	Ka();
	let a = me();
	a.__VUE__ = !0, process.env.NODE_ENV !== "production" && hr(a.__VUE_DEVTOOLS_GLOBAL_HOOK__, a);
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = process.env.NODE_ENV !== "production" && F ? !1 : !!t.dynamicChildren) => {
		if (e === t) return;
		e && !yo(e, t) && (i = we(e), ye(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case so:
				y(e, t, r, i);
				break;
			case co:
				b(e, t, r, i);
				break;
			case lo:
				e == null ? x(t, r, i, s) : process.env.NODE_ENV !== "production" && ee(e, t, r, s);
				break;
			case oo:
				se(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? ne(e, t, r, i, a, o, s, c, l) : f & 6 ? ce(e, t, r, i, a, o, s, c, l) : f & 64 || f & 128 ? u.process(e, t, r, i, a, o, s, c, l, Ee) : process.env.NODE_ENV !== "production" && N("Invalid VNode type:", u, `(${typeof u})`);
		}
		d != null && a ? $r(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && $r(e.ref, null, o, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, ee = (e, t, n, r) => {
		if (t.children !== e.children) {
			let i = h(e.anchor);
			C(e), [t.el, t.anchor] = _(t.children, n, i, r);
		} else t.el = e.el, t.anchor = e.anchor;
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ne = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) re(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), w(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, re = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && ae(e.children, d, null, r, i, Ya(e, a), s, u), _ && Mr(e, null, r, "created"), ie(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !te(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && Fo(f, r, e);
		}
		process.env.NODE_ENV !== "production" && (E(d, "__vnode", e, !0), E(d, "__vueParentComponent", r, !0)), _ && Mr(e, null, r, "beforeMount");
		let v = Za(i, g);
		if (v ? g.beforeEnter(d) : g && !g.persisted && (d[io] = !0), o(d, t, n), (f = m && m.onVnodeMounted) || v || _) {
			let t = process.env.NODE_ENV !== "production" && F;
			L(() => {
				let n;
				process.env.NODE_ENV !== "production" && (n = er(t));
				try {
					f && Fo(f, r, e), v && g.enter(d), _ && Mr(e, null, r, "mounted");
				} finally {
					process.env.NODE_ENV !== "production" && er(n);
				}
			}, i);
		}
	}, ie = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (process.env.NODE_ENV !== "production" && n.patchFlag > 0 && n.patchFlag & 2048 && (n = aa(n.children) || n), t === n || ro(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				ie(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ae = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Mo(e[l]) : jo(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, w = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el;
		process.env.NODE_ENV !== "production" && (l.__vnode = n);
		let { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && Xa(r, !1), (g = h.onVnodeBeforeUpdate) && Fo(g, r, n, e), f && Mr(n, e, r, "beforeUpdate"), r && Xa(r, !0), (process.env.NODE_ENV !== "production" && F || d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length)) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? (oe(e.dynamicChildren, d, l, r, i, Ya(n, a), o), process.env.NODE_ENV !== "production" && Qa(e, n)) : s || he(e, n, l, null, r, i, Ya(n, a), o, !1), u > 0) {
			if (u & 16) T(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && T(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && L(() => {
			g && Fo(g, r, n, e), f && Mr(n, e, r, "updated");
		}, i);
	}, oe = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || no(c), d = u && (c.type === oo || !yo(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, T = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !te(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (te(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, se = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		process.env.NODE_ENV !== "production" && (F || p & 2048) && (p = 0, l = !1, m = null), h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), ae(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (oe(e.dynamicChildren, m, n, i, a, s, c), process.env.NODE_ENV === "production" ? (t.key != null || i && t === i.subTree) && Qa(e, t, !0) : Qa(e, t)) : he(e, t, n, f, i, a, s, c, l);
	}, ce = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : le(t, n, r, i, a, o, c) : de(e, t, c);
	}, le = (e, t, n, r, i, a, o) => {
		let s = e.component = zo(e, r, i);
		if (process.env.NODE_ENV !== "production" && s.type.__hmrId && rr(s), process.env.NODE_ENV !== "production" && (Sn(e), Ua(s, "mount")), ni(e) && (s.ctx.renderer = Ee), process.env.NODE_ENV !== "production" && Ua(s, "init"), Yo(s, !1, o), process.env.NODE_ENV !== "production" && Wa(s, "init"), process.env.NODE_ENV !== "production" && F && (e.el = null), s.asyncDep) {
			if (i && i.registerDep(s, fe, o, a), !e.el) {
				let r = s.subTree = To(co);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else fe(s, e, t, n, i, a, o);
		process.env.NODE_ENV !== "production" && (Cn(), Wa(s, "mount"));
	}, de = (e, t, n) => {
		let r = t.component = e.component;
		if (la(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				process.env.NODE_ENV !== "production" && Sn(t), t.el = e.el, t.placeholder = e.placeholder, pe(r, t, n), process.env.NODE_ENV !== "production" && Cn();
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, fe = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = eo(e);
					if (n) {
						t && (t.el = c.el, pe(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? L(t, i) : l());
							};
							t.flags = 48, L(t, i);
						});
						return;
					}
				}
				let u = t, d;
				process.env.NODE_ENV !== "production" && Sn(t || e.vnode), Xa(e, !1), t ? (t.el = c.el, pe(e, t, o)) : t = c, n && ue(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Fo(d, s, t, c), Xa(e, !0), process.env.NODE_ENV !== "production" && Ua(e, "render");
				let f = ra(e);
				process.env.NODE_ENV !== "production" && Wa(e, "render");
				let p = e.subTree;
				e.subTree = f, process.env.NODE_ENV !== "production" && Ua(e, "patch"), v(p, f, m(p.el || no(p)), we(p), e, i, a), process.env.NODE_ENV !== "production" && Wa(e, "patch"), t.el = f.el, u === null && fa(e, f.el), r && L(r, i), (d = t.props && t.props.onVnodeUpdated) && L(() => Fo(d, s, t, c), i), process.env.NODE_ENV !== "production" && yr(e), process.env.NODE_ENV !== "production" && Cn();
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = ti(t);
				if (Xa(e, !1), l && ue(l), !m && (o = c && c.onVnodeBeforeMount) && Fo(o, d, t), Xa(e, !0), s && Oe) {
					let t = () => {
						process.env.NODE_ENV !== "production" && Ua(e, "render"), e.subTree = ra(e), process.env.NODE_ENV !== "production" && Wa(e, "render"), process.env.NODE_ENV !== "production" && Ua(e, "hydrate"), Oe(s, e.subTree, e, i, null), process.env.NODE_ENV !== "production" && Wa(e, "hydrate");
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0), process.env.NODE_ENV !== "production" && Ua(e, "render");
					let o = e.subTree = ra(e);
					process.env.NODE_ENV !== "production" && Wa(e, "render"), process.env.NODE_ENV !== "production" && Ua(e, "patch"), v(null, o, n, r, e, i, a), process.env.NODE_ENV !== "production" && Wa(e, "patch"), t.el = o.el;
				}
				if (u && L(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					L(() => Fo(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && ti(d.vnode) && d.vnode.shapeFlag & 256) && e.a && L(e.a, i), e.isMounted = !0, process.env.NODE_ENV !== "production" && vr(e), t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new ze(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Wn(u), Xa(e, !0), process.env.NODE_ENV !== "production" && (c.onTrack = e.rtc ? (t) => ue(e.rtc, t) : void 0, c.onTrigger = e.rtg ? (t) => ue(e.rtg, t) : void 0), l();
	}, pe = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, va(e, t.props, r, n), Ba(e, t.children, n), et(), qn(e), tt();
	}, he = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				_e(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				ge(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && Ce(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? _e(l, d, n, r, i, a, o, s, c) : Ce(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && ae(d, n, r, i, a, o, s, c));
	}, ge = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? Mo(t[p]) : jo(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? Ce(e, a, o, !0, !1, f) : ae(t, r, i, a, o, s, c, l, f);
	}, _e = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? Mo(t[u]) : jo(t[u]);
			if (yo(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? Mo(t[p]) : jo(t[p]);
			if (yo(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? Mo(t[u]) : jo(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) ye(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? Mo(t[u]) : jo(t[u]);
				e.key != null && (process.env.NODE_ENV !== "production" && g.has(e.key) && N("Duplicate keys found during update:", JSON.stringify(e.key), "Make sure keys are unique."), g.set(e.key, u));
			}
			let _, y = 0, b = p - h + 1, x = !1, ee = 0, S = Array(b);
			for (u = 0; u < b; u++) S[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					ye(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (S[_ - h] === 0 && yo(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? ye(n, a, o, !0) : (S[i - h] = u + 1, i >= ee ? ee = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let C = x ? $a(S) : n;
			for (_ = C.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || no(f) : i;
				S[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== C[_] ? ve(n, r, p, 2) : _--);
			}
		}
	}, ve = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ve(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, Ee);
		else if (c === oo) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) ve(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === lo) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[Ur] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), L(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[Ur];
					a._isLeaving && a[Ur](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, ye = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (et(), $r(s, null, n, e, !0), tt()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !ti(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Fo(_, t, e), u & 6) Se(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Mr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, Ee, r) : l && !l.hasOnce && (a !== oo || d > 0 && d & 64) ? Ce(l, t, n, !1, !0) : (a === oo && d & 384 || !i && u & 16) && Ce(c, t, n), r && be(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && L(() => {
			_ && Fo(_, t, e), h && Mr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, be = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === oo;
		if (a && !i) {
			xe(n, r);
			return;
		}
		if (t === lo) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? qr(e) : e, c = () => {
			a ? m(n) && xe(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, xe = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, Se = (e, t, n) => {
		process.env.NODE_ENV !== "production" && e.type.__hmrId && ir(e);
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		to(c), to(l), r && ue(r), i.stop(), a ? (a.flags |= 8, ye(o, e, t, n)) : o && (o.transition = e.vnode.transition, ye(o, e, t, n)), s && L(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, L(u, t), process.env.NODE_ENV !== "production" && xr(e);
	}, Ce = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) ye(e[o], t, n, r, i);
	}, we = (e) => {
		if (e.shapeFlag & 6) return we(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Vr];
		return n ? h(n) : t;
	}, Te = (e, t, n) => {
		Xn(() => {
			e == null ? t._vnode && ye(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : Ro());
	}, Ee = {
		p: v,
		um: ye,
		m: ve,
		r: be,
		mt: le,
		mc: ae,
		pc: he,
		pbc: oe,
		n: we,
		o: e
	}, De, Oe;
	return i && ([De, Oe] = i(Ee)), {
		render: Te,
		hydrate: De,
		createApp: Ji(Te, De)
	};
}
function Ya({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Xa({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Za(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Qa(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Mo(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Qa(t, a)), a.type === so && (a.patchFlag === -1 && (a = i[e] = Mo(a)), a.el = t.el), a.type === co && !a.el && (a.el = t.el), process.env.NODE_ENV !== "production" && a.el && (a.el.__vnode = a);
	}
}
function $a(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function eo(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : eo(t);
}
function to(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function no(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return no(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? no(n.activeBranch) : null;
}
var ro = (e) => e.__isSuspense, io = /* @__PURE__ */ Symbol("_deferredEnter");
function ao(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : Kn(e);
}
var oo = /* @__PURE__ */ Symbol.for("v-fgt"), so = /* @__PURE__ */ Symbol.for("v-txt"), co = /* @__PURE__ */ Symbol.for("v-cmt"), lo = /* @__PURE__ */ Symbol.for("v-stc"), uo = [], R = null;
function fo(e = !1) {
	uo.push(R = e ? null : []);
}
function po() {
	uo.pop(), R = uo[uo.length - 1] || null;
}
var mo = 1;
function ho(e, t = !1) {
	mo += e, e < 0 && R && t && (R.hasOnce = !0);
}
function go(e) {
	return e.dynamicChildren = mo > 0 ? R || n : null, po(), mo > 0 && R && R.push(e), e;
}
function _o(e, t, n, r, i, a) {
	return go(Co(e, t, n, r, i, a, !0));
}
function vo(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function yo(e, t) {
	if (process.env.NODE_ENV !== "production" && t.shapeFlag & 6 && e.component) {
		let n = tr.get(t.type);
		if (n && n.has(e.component)) return e.shapeFlag &= -257, t.shapeFlag &= -513, !1;
	}
	return e.type === t.type && e.key === t.key;
}
var bo = (...e) => Eo(...e), xo = ({ key: e }) => e ?? null, So = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ M(e) || h(e) ? {
	i: Dr,
	r: e,
	k: t,
	f: !!n
} : e);
function Co(e, t = null, n = null, r = 0, i = null, a = e === oo ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && xo(t),
		ref: t && So(t),
		scopeId: Or,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: Dr
	};
	if (s ? (No(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), process.env.NODE_ENV !== "production" && c.key !== c.key && N("VNode created with invalid key (NaN). VNode type:", c.type), process.env.NODE_ENV !== "production" && t && c.shapeFlag & 1) {
		let e = t.innerHTML == null ? t.textContent == null ? null : "textContent" : "innerHTML";
		e && wo(c.children) && N(`The \`${e}\` prop on <${c.type}> will override its children. Remove either the \`${e}\` prop or the children.`);
	}
	return mo > 0 && !o && R && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && R.push(c), c;
}
function wo(e) {
	return g(e) ? e !== "" : d(e) ? e.length > 0 : !1;
}
var To = process.env.NODE_ENV === "production" ? Eo : bo;
function Eo(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== yi || (process.env.NODE_ENV !== "production" && !e && N(`Invalid vnode type when creating vnode: ${e}.`), e = co), vo(e)) {
		let r = Oo(e, t, !0);
		return n && No(r, n), mo > 0 && !a && R && (r.shapeFlag & 6 ? R[R.indexOf(e)] = r : R.push(r)), r.patchFlag = -2, r;
	}
	if (ls(e) && (e = e.__vccOpts), t) {
		t = Do(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = be(e)), v(n) && (/* @__PURE__ */ nn(n) && !d(n) && (n = s({}, n)), t.style = he(n));
	}
	let o = g(e) ? 1 : ro(e) ? 128 : Hr(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return process.env.NODE_ENV !== "production" && o & 4 && /* @__PURE__ */ nn(e) && (e = /* @__PURE__ */ j(e), N("Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`.", "\nComponent that was made reactive: ", e)), Co(e, t, n, r, i, o, a, !0);
}
function Do(e) {
	return e ? /* @__PURE__ */ nn(e) ? s({}, e) : ha(e) ? s({}, e[es] || e) : e : null;
}
function Oo(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Po(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && xo(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(So(t)) : [a, So(t)] : So(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: process.env.NODE_ENV !== "production" && o === -1 && d(s) ? s.map(ko) : s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== oo ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && Oo(e.ssContent),
		ssFallback: e.ssFallback && Oo(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && Kr(u, c.clone(u)), u;
}
function ko(e) {
	let t = Oo(e);
	return d(e.children) && (t.children = e.children.map(ko)), t;
}
function Ao(e = " ", t = 0) {
	return To(so, null, e, t);
}
function jo(e) {
	return e == null || typeof e == "boolean" ? To(co) : d(e) ? To(oo, null, e.slice()) : vo(e) ? Mo(e) : To(so, null, String(e));
}
function Mo(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Oo(e);
}
function No(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), No(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !ha(t) ? t._ctx = Dr : r === 3 && Dr && (Dr.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			No(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Dr
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Ao(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Po(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = be([t.class, r.class]));
		else if (e === "style") t.style = he([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Fo(e, t, n, r = null) {
	Mn(e, t, 7, [n, r]);
}
var Io = /* @__PURE__ */ Ki(), Lo = 0;
function Ro() {
	return Lo;
}
function zo(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || Io, o = {
		uid: Lo++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Ie(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: Sa(i, a),
		emitsOptions: $i(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = process.env.NODE_ENV === "production" ? { _: o } : Di(o), o.root = n ? n.root : o, o.emit = Zi.bind(null, o), e.ce && e.ce(o), o;
}
var z = null, Bo = () => z || Dr, Vo, Ho;
{
	let e = me(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Vo = t("__VUE_INSTANCE_SETTERS__", (e) => z = e), Ho = t("__VUE_SSR_SETTERS__", (e) => Jo = e);
}
var Uo = (e) => {
	let t = z;
	return Vo(e), e.scope.on(), () => {
		e.scope.off(), Vo(t);
	};
}, Wo = () => {
	z && z.scope.off(), Vo(null);
}, Go = /* @__PURE__ */ e("slot,component");
function Ko(e, { isNativeTag: t }) {
	(Go(e) || t(e)) && N("Do not use built-in or reserved HTML elements as component id: " + e);
}
function qo(e) {
	return e.vnode.shapeFlag & 4;
}
var Jo = !1;
function Yo(e, t = !1, n = !1) {
	t && Ho(t);
	let { props: r, children: i } = e.vnode, a = qo(e);
	ga(e, r, a, t), za(e, i, n || t);
	let o = a ? Xo(e, t) : void 0;
	return t && Ho(!1), o;
}
function Xo(e, t) {
	let n = e.type;
	if (process.env.NODE_ENV !== "production") {
		if (n.name && Ko(n.name, e.appContext.config), n.components) {
			let t = Object.keys(n.components);
			for (let n = 0; n < t.length; n++) Ko(t[n], e.appContext.config);
		}
		if (n.directives) {
			let e = Object.keys(n.directives);
			for (let t = 0; t < e.length; t++) jr(e[t]);
		}
		n.compilerOptions && Qo() && N("\"compilerOptions\" is only supported when using a build of Vue that includes the runtime compiler. Since you are using a runtime-only build, the options should be passed via your build tool config instead.");
	}
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Ei), process.env.NODE_ENV !== "production" && Oi(e);
	let { setup: r } = n;
	if (r) {
		et();
		let i = e.setupContext = r.length > 1 ? rs(e) : null, a = Uo(e), o = jn(r, e, 0, [process.env.NODE_ENV === "production" ? e.props : /* @__PURE__ */ Qt(e.props), i]), s = y(o);
		if (tt(), a(), (s || e.sp) && !ti(e) && Yr(e), s) {
			if (o.then(Wo, Wo), t) return o.then((n) => {
				Ho(!0);
				try {
					Zo(e, n, t);
				} finally {
					Ho(!1);
				}
			}).catch((t) => {
				Nn(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = o, process.env.NODE_ENV !== "production" && !e.suspense && N(`Component <${cs(e, n)}>: setup function returned a promise, but no <Suspense> boundary was found in the parent component tree. A component with async setup() must be nested in a <Suspense> in order to be rendered.`);
		} else Zo(e, o, t);
	} else $o(e, t);
}
function Zo(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) ? (process.env.NODE_ENV !== "production" && vo(t) && N("setup() should not return VNodes directly - return a render function instead."), process.env.NODE_ENV !== "production" && (e.devtoolsRawSetupState = t), e.setupState = fn(t), process.env.NODE_ENV !== "production" && ki(e)) : process.env.NODE_ENV !== "production" && t !== void 0 && N(`setup() should return an object. Received: ${t === null ? "null" : typeof t}`), $o(e, n);
}
var Qo = () => !0;
function $o(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = Uo(e);
		et();
		try {
			Ni(e);
		} finally {
			tt(), t();
		}
	}
	process.env.NODE_ENV !== "production" && !i.render && e.render === r && !t && (i.template ? N("Component provided template option but runtime compilation is not supported in this build of Vue. Configure your bundler to alias \"vue\" to \"vue/dist/vue.esm-bundler.js\".") : N("Component is missing template or render function: ", i));
}
var es = /* @__PURE__ */ Symbol(), ts = process.env.NODE_ENV === "production" ? { get(e, t) {
	return k(e, "get", ""), t === es ? e : e[t];
} } : {
	get(e, t) {
		return na(), k(e, "get", ""), t === es ? e : e[t];
	},
	set() {
		return N("setupContext.attrs is readonly."), !1;
	},
	deleteProperty() {
		return N("setupContext.attrs is readonly."), !1;
	}
};
function ns(e) {
	return new Proxy(e.slots, { get(t, n) {
		return k(e, "get", "$slots"), t[n];
	} });
}
function rs(e) {
	let t = (t) => {
		if (process.env.NODE_ENV !== "production" && (e.exposed && N("expose() should be called only once per setup()."), t != null)) {
			let e = typeof t;
			e === "object" && (d(t) ? e = "array" : /* @__PURE__ */ M(t) && (e = "ref")), e !== "object" && N(`expose() should be passed a plain object, received ${e}.`);
		}
		e.exposed = t || {};
	};
	if (process.env.NODE_ENV !== "production") {
		let n, r;
		return Object.freeze({
			get attrs() {
				return n ||= new Proxy(e.attrs, ts);
			},
			get slots() {
				return r ||= ns(e);
			},
			get emit() {
				return (t, ...n) => e.emit(t, ...n);
			},
			expose: t
		});
	}
	return {
		attrs: new Proxy(e.attrs, ts),
		slots: e.slots,
		emit: e.emit,
		expose: t
	};
}
function is(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(fn(rn(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Ci) return Ci[n](e);
		},
		has(e, t) {
			return t in e || t in Ci;
		}
	}) : e.proxy;
}
var as = /(?:^|[-_])\w/g, os = (e) => e.replace(as, (e) => e.toUpperCase()).replace(/[-_]/g, "");
function ss(e, t = !0) {
	return h(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function cs(e, t, n = !1) {
	let r = ss(t);
	if (!r && t.__file) {
		let e = t.__file.match(/([^/\\]+)\.\w+$/);
		e && (r = e[1]);
	}
	if (!r && e) {
		let n = (e) => {
			for (let n in e) if (e[n] === t) return n;
		};
		r = n(e.components) || e.parent && n(e.parent.type.components) || n(e.appContext.components);
	}
	return r ? os(r) : n ? "App" : "Anonymous";
}
function ls(e) {
	return h(e) && "__vccOpts" in e;
}
var us = (e, t) => {
	let n = /* @__PURE__ */ mn(e, t, Jo);
	if (process.env.NODE_ENV !== "production") {
		let e = Bo();
		e && e.appContext.config.warnRecursiveComputed && (n._warnRecursive = !0);
	}
	return n;
};
function ds() {
	if (process.env.NODE_ENV === "production" || typeof window > "u") return;
	let e = { style: "color:#3ba776" }, n = { style: "color:#1677ff" }, r = { style: "color:#f5222d" }, i = { style: "color:#eb2f96" }, a = {
		__vue_custom_formatter: !0,
		header(t) {
			if (!v(t)) return null;
			if (t.__isVue) return [
				"div",
				e,
				"VueInstance"
			];
			if (/* @__PURE__ */ M(t)) {
				et();
				let n = t.value;
				return tt(), [
					"div",
					{},
					[
						"span",
						e,
						p(t)
					],
					"<",
					l(n),
					">"
				];
			}
			return /* @__PURE__ */ en(t) ? [
				"div",
				{},
				[
					"span",
					e,
					/* @__PURE__ */ A(t) ? "ShallowReactive" : "Reactive"
				],
				"<",
				l(t),
				`>${/* @__PURE__ */ tn(t) ? " (readonly)" : ""}`
			] : /* @__PURE__ */ tn(t) ? [
				"div",
				{},
				[
					"span",
					e,
					/* @__PURE__ */ A(t) ? "ShallowReadonly" : "Readonly"
				],
				"<",
				l(t),
				">"
			] : null;
		},
		hasBody(e) {
			return e && e.__isVue;
		},
		body(e) {
			if (e && e.__isVue) return [
				"div",
				{},
				...o(e.$)
			];
		}
	};
	function o(e) {
		let n = [];
		e.type.props && e.props && n.push(c("props", /* @__PURE__ */ j(e.props))), e.setupState !== t && n.push(c("setup", e.setupState)), e.data !== t && n.push(c("data", /* @__PURE__ */ j(e.data)));
		let r = u(e, "computed");
		r && n.push(c("computed", r));
		let a = u(e, "inject");
		return a && n.push(c("injected", a)), n.push([
			"div",
			{},
			[
				"span",
				{ style: i.style + ";opacity:0.66" },
				"$ (internal): "
			],
			["object", { object: e }]
		]), n;
	}
	function c(e, t) {
		return t = s({}, t), Object.keys(t).length ? [
			"div",
			{ style: "line-height:1.25em;margin-bottom:0.6em" },
			[
				"div",
				{ style: "color:#476582" },
				e
			],
			[
				"div",
				{ style: "padding-left:1.25em" },
				...Object.keys(t).map((e) => [
					"div",
					{},
					[
						"span",
						i,
						e + ": "
					],
					l(t[e], !1)
				])
			]
		] : ["span", {}];
	}
	function l(e, t = !0) {
		return typeof e == "number" ? [
			"span",
			n,
			e
		] : typeof e == "string" ? [
			"span",
			r,
			JSON.stringify(e)
		] : typeof e == "boolean" ? [
			"span",
			i,
			e
		] : v(e) ? ["object", { object: t ? /* @__PURE__ */ j(e) : e }] : [
			"span",
			r,
			String(e)
		];
	}
	function u(e, t) {
		let n = e.type;
		if (h(n)) return;
		let r = {};
		for (let i in e.ctx) f(n, i, t) && (r[i] = e.ctx[i]);
		return r;
	}
	function f(e, t, n) {
		let r = e[n];
		if (d(r) && r.includes(t) || v(r) && t in r || e.extends && f(e.extends, t, n) || e.mixins && e.mixins.some((e) => f(e, t, n))) return !0;
	}
	function p(e) {
		return /* @__PURE__ */ A(e) ? "ShallowRef" : e.effect ? "ComputedRef" : "Ref";
	}
	window.devtoolsFormatters ? window.devtoolsFormatters.push(a) : window.devtoolsFormatters = [a];
}
var fs = "3.5.46", B = process.env.NODE_ENV === "production" ? r : N;
process.env.NODE_ENV, process.env.NODE_ENV;
// node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var ps = void 0, ms = typeof window < "u" && window.trustedTypes;
if (ms) try {
	ps = /* @__PURE__ */ ms.createPolicy("vue", { createHTML: (e) => e });
} catch (e) {
	process.env.NODE_ENV !== "production" && B(`Error creating trusted types policy: ${e}`);
}
var hs = ps ? (e) => ps.createHTML(e) : (e) => e, gs = "http://www.w3.org/2000/svg", _s = "http://www.w3.org/1998/Math/MathML", vs = typeof document < "u" ? document : null, ys = vs && /* @__PURE__ */ vs.createElement("template"), bs = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? vs.createElementNS(gs, e) : t === "mathml" ? vs.createElementNS(_s, e) : n ? vs.createElement(e, { is: n }) : vs.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => vs.createTextNode(e),
	createComment: (e) => vs.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => vs.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			ys.innerHTML = hs(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = ys.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, xs = /* @__PURE__ */ Symbol("_vtc");
function Ss(e, t, n) {
	let r = e[xs];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Cs = /* @__PURE__ */ Symbol("_vod"), ws = /* @__PURE__ */ Symbol("_vsh"), Ts = /* @__PURE__ */ Symbol(process.env.NODE_ENV === "production" ? "" : "CSS_VAR_TEXT");
process.env.NODE_ENV;
var Es = /(?:^|;)\s*display\s*:/;
function Ds(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? As(r, t, "");
			}
			else for (let e in t) n[e] ?? As(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? As(r, i, "") : Ps(e, i, !g(t) && t ? t[i] : void 0, o) || As(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Ts];
			e && (n += ";" + e), r.cssText = n, a = Es.test(n);
		}
	} else t && e.removeAttribute("style");
	Cs in e && (i && t === n || (e[Cs] = a ? r.display : ""), e[ws] && (r.display = "none"));
}
var Os = /[^\\];\s*$/, ks = /\s*!important$/;
function As(e, t, n) {
	if (d(n)) n.forEach((n) => As(e, t, n));
	else if (n ??= "", process.env.NODE_ENV !== "production" && Os.test(n) && B(`Unexpected semicolon at the end of '${t}' style value: '${n}'`), t.startsWith("--")) ks.test(n) ? e.setProperty(t, n.replace(ks, ""), "important") : e.setProperty(t, n);
	else {
		let r = Ns(e, t);
		ks.test(n) ? e.setProperty(T(r), n.replace(ks, ""), "important") : e[r] = n;
	}
}
var js = [
	"Webkit",
	"Moz",
	"ms"
], Ms = {};
function Ns(e, t) {
	let n = Ms[t];
	if (n) return n;
	let r = w(t);
	if (r !== "filter" && r in e) return Ms[t] = r;
	r = se(r);
	for (let n = 0; n < js.length; n++) {
		let i = js[n] + r;
		if (i in e) return Ms[t] = i;
	}
	return t;
}
function Ps(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var Fs = "http://www.w3.org/1999/xlink";
function Is(e, t, n, r, i, a = De(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Fs, t.slice(6, t.length)) : e.setAttributeNS(Fs, t, n) : n == null || a && !Oe(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function Ls(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? hs(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = Oe(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch (e) {
		process.env.NODE_ENV !== "production" && !o && B(`Failed setting prop "${t}" on <${a.toLowerCase()}>: value ${n} is invalid.`, e);
	}
	o && e.removeAttribute(i || t);
}
function Rs(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function zs(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Bs = /* @__PURE__ */ Symbol("_vei");
function Vs(e, t, n, r, i = null) {
	let a = e[Bs] || (e[Bs] = {}), o = a[t];
	if (r && o) o.value = process.env.NODE_ENV === "production" ? r : Ys(r, t);
	else {
		let [n, s] = Ws(t);
		r ? Rs(e, n, a[t] = Js(process.env.NODE_ENV === "production" ? r : Ys(r, t), i), s) : o && (zs(e, n, o, s), a[t] = void 0);
	}
}
var Hs = /(Once|Passive|Capture)$/, Us = /^on:?(?:Once|Passive|Capture)$/;
function Ws(e) {
	let t, n;
	for (; (n = e.match(Hs)) && !Us.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : T(e.slice(2)), t];
}
var Gs = 0, Ks = /* @__PURE__ */ Promise.resolve(), qs = () => Gs ||= (Ks.then(() => Gs = 0), Date.now());
function Js(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && Mn(e, t, 5, a);
			}
		} else Mn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = qs(), n;
}
function Ys(e, t) {
	return h(e) || d(e) ? e : (B(`Wrong type passed as event handler to ${t} - did you forget @ or : in front of your prop?
Expected function or array of functions, received type ${typeof e}.`), r);
}
var Xs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Zs = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? Ss(e, r, c) : t === "style" ? Ds(e, n, r) : a(t) ? o(t) || Vs(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Qs(e, t, r, c)) ? (Ls(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Is(e, t, r, c, s, t !== "value")) : e._isVueCE && ($s(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? Ls(e, w(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Is(e, t, r, c));
};
function Qs(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Xs(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Xs(t) && g(n) ? !1 : t in e;
}
function $s(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = w(t);
	return Array.isArray(n) ? n.some((e) => w(e) === r) : Object.keys(n).some((e) => w(e) === r);
}
var ec = {};
// @__NO_SIDE_EFFECTS__
function tc(e, t, n) {
	let r = /* @__PURE__ */ Jr(e, t);
	S(r) && (r = s({}, r, t));
	class i extends rc {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var nc = typeof HTMLElement < "u" ? HTMLElement : class {}, rc = class e extends nc {
	constructor(e, t = {}, n = cc) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== cc ? this._root = this.shadowRoot : (process.env.NODE_ENV !== "production" && this.shadowRoot && B("Custom element has pre-rendered declarative shadow root but is not defined as hydratable. Use `defineSSRCustomElement`."), e.shadowRoot === !1 ? this._root = this : (this.attachShadow(s({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot));
	}
	connectedCallback() {
		if (!this.isConnected) return;
		!this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
		let t = this;
		for (; t &&= t.assignedSlot || t.parentNode || t.host;) if (t instanceof e) {
			this._parent = t;
			break;
		}
		this._instance || (this._resolved ? this._mount(this._def) : t && t._pendingResolve ? this._pendingResolve = t._pendingResolve.then(() => {
			if (this._pendingResolve = void 0, this.isConnected) return this._resolveDef();
		}) : this._resolveDef());
	}
	_setParent(e = this._parent) {
		e && (this._instance.parent = e._instance, this._inheritParentContext(e));
	}
	_inheritParentContext(e = this._parent) {
		e && this._app && Object.setPrototypeOf(this._app._context.provides, e._instance.provides);
	}
	disconnectedCallback() {
		this._connected = !1, Hn(() => {
			this._connected || (this._ob &&= (this._ob.disconnect(), null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets &&= (this._teleportTargets.clear(), void 0));
		});
	}
	_processMutations(e) {
		for (let t of e) this._setAttr(t.attributeName);
	}
	_resolveDef() {
		if (this._pendingResolve) return this._pendingResolve;
		for (let e = 0; e < this.attributes.length; e++) this._setAttr(this.attributes[e].name);
		this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: !0 });
		let e = (e, t = !1) => {
			this._resolved = !0, this._pendingResolve = void 0;
			let { props: n, styles: r } = e, i;
			if (n && !d(n)) for (let e in n) {
				let t = n[e];
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = fe(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[w(e)] = !0);
			}
			this._numberProps = i, this._resolveProps(e), this.shadowRoot ? this._applyStyles(r) : process.env.NODE_ENV !== "production" && r && B("Custom element style injection is not supported when using shadowRoot: false"), this._connected && this._mount(e);
		}, t = this._def.__asyncLoader;
		if (t) return this._pendingResolve = t().then((t) => {
			t.configureApp = this._def.configureApp, e(this._def = t, !0);
		}), this._pendingResolve;
		e(this._def);
	}
	_mount(e) {
		process.env.NODE_ENV !== "production" && !e.name && (e.name = "VueElement"), this._app = this._createApp(e), this._inheritParentContext(), e.configureApp && e.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
		let t = this._instance && this._instance.exposed;
		if (t) for (let e in t) u(this, e) ? process.env.NODE_ENV !== "production" && B(`Exposed property "${e}" already exists on custom element.`) : Object.defineProperty(this, e, { get: () => un(t[e]) });
	}
	_resolveProps(e) {
		let { props: t } = e, n = d(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) e[0] !== "_" && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(w)) process.env.NODE_ENV !== "production" && e in Object.getPrototypeOf(this) && B(`Custom element prop "${e}" conflicts with an existing property on the element and will overwrite it.`), Object.defineProperty(this, e, {
			get() {
				return this._getProp(e);
			},
			set(t) {
				this._setProp(e, t, !0, !this._patching);
			}
		});
	}
	_setAttr(e) {
		if (e.startsWith("data-v-")) return;
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : ec, r = w(e);
		t && this._numberProps && this._numberProps[r] && (n = fe(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === ec ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(T(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(T(e), t + "") : t || this.removeAttribute(T(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), sc(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = To(this._def, s(e, this._props));
		return this._instance || (t.ce = (e) => {
			this._instance = e, e.ce = this, e.isCE = !0, process.env.NODE_ENV !== "production" && (e.ceReload = (e) => {
				this._styles && (this._styles.forEach((e) => this._root.removeChild(e)), this._styles.length = 0), this._styleAnchors.delete(this._def), this._applyStyles(e), this._instance = null, this._update();
			});
			let t = (e, t) => {
				this.dispatchEvent(new CustomEvent(e, S(t[0]) ? s({ detail: t }, t[0]) : { detail: t }));
			};
			e.emit = (e, ...n) => {
				t(e, n), T(e) !== e && t(T(e), n);
			}, this._setParent();
		}), t;
	}
	_applyStyles(e, t, n) {
		if (!e) return;
		if (t) {
			if (t === this._def || this._styleChildren.has(t)) return;
			this._styleChildren.add(t);
		}
		let r = this._nonce, i = this.shadowRoot, a = n ? this._getStyleAnchor(n) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(i), o = null;
		for (let s = e.length - 1; s >= 0; s--) {
			let c = document.createElement("style");
			if (r && c.setAttribute("nonce", r), c.textContent = e[s], i.insertBefore(c, o || a), o = c, s === 0 && (n || this._styleAnchors.set(this._def, c), t && this._styleAnchors.set(t, c)), process.env.NODE_ENV !== "production") {
				if (t) {
					if (t.__hmrId) {
						this._childStyles ||= /* @__PURE__ */ new Map();
						let e = this._childStyles.get(t.__hmrId);
						e || this._childStyles.set(t.__hmrId, e = []), e.push(c);
					}
				} else (this._styles ||= []).push(c);
			}
		}
	}
	_getStyleAnchor(e) {
		if (!e) return null;
		let t = this._styleAnchors.get(e);
		return t && t.parentNode === this.shadowRoot ? t : (t && this._styleAnchors.delete(e), null);
	}
	_getRootStyleInsertionAnchor(e) {
		for (let t = 0; t < e.childNodes.length; t++) {
			let n = e.childNodes[t];
			if (!(n instanceof HTMLStyleElement)) return n;
		}
		return null;
	}
	_parseSlots() {
		let e = this._slots = {}, t;
		for (; t = this.firstChild;) {
			let n = t.nodeType === 1 && t.getAttribute("slot") || "default";
			(e[n] || (e[n] = [])).push(t), this.removeChild(t);
		}
	}
	_renderSlots() {
		let e = this._getSlots(), t = this._instance.type.__scopeId;
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = r.getAttribute("name") || "default", a = this._slots[i], o = r.parentNode;
			if (a) for (let e of a) {
				if (t && e.nodeType === 1) {
					let n = t + "-s", r = document.createTreeWalker(e, 1);
					e.setAttribute(n, "");
					let i;
					for (; i = r.nextNode();) i.setAttribute(n, "");
				}
				o.insertBefore(e, r);
			}
			else for (; r.firstChild;) o.insertBefore(r.firstChild, r);
			o.removeChild(r);
		}
	}
	_getSlots() {
		let e = [this];
		this._teleportTargets && e.push(...this._teleportTargets);
		let t = /* @__PURE__ */ new Set();
		for (let n of e) {
			let e = n.querySelectorAll("slot");
			for (let n = 0; n < e.length; n++) t.add(e[n]);
		}
		return Array.from(t);
	}
	_injectChildStyle(e, t) {
		this._applyStyles(e.styles, e, t);
	}
	_beginPatch() {
		this._patching = !0, this._dirty = !1;
	}
	_endPatch() {
		this._patching = !1, this._dirty && this._instance && this._update();
	}
	_hasShadowRoot() {
		return this._def.shadowRoot !== !1;
	}
	_removeChildStyle(e) {
		if (process.env.NODE_ENV !== "production" && (this._styleChildren.delete(e), this._styleAnchors.delete(e), this._childStyles && e.__hmrId)) {
			let t = this._childStyles.get(e.__hmrId);
			t && (t.forEach((e) => this._root.removeChild(e)), t.length = 0);
		}
	}
}, ic = /* @__PURE__ */ s({ patchProp: Zs }, bs), ac;
function oc() {
	return ac ||= qa(ic);
}
var sc = ((...e) => {
	oc().render(...e);
}), cc = ((...e) => {
	let t = oc().createApp(...e);
	process.env.NODE_ENV !== "production" && (uc(t), dc(t));
	let { mount: n } = t;
	return t.mount = (e) => {
		let r = fc(e);
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, lc(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function lc(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function uc(e) {
	Object.defineProperty(e.config, "isNativeTag", {
		value: (e) => we(e) || Te(e) || Ee(e),
		writable: !1
	});
}
function dc(e) {
	if (Qo()) {
		let t = e.config.isCustomElement;
		Object.defineProperty(e.config, "isCustomElement", {
			get() {
				return t;
			},
			set() {
				B("The `isCustomElement` config option is deprecated. Use `compilerOptions.isCustomElement` instead.");
			}
		});
		let n = e.config.compilerOptions, r = "The `compilerOptions` config option is only respected when using a build of Vue.js that includes the runtime compiler (aka \"full build\"). Since you are using the runtime-only build, `compilerOptions` must be passed to `@vue/compiler-dom` in the build setup instead.\n- For vue-loader: pass it via vue-loader's `compilerOptions` loader option.\n- For vue-cli: see https://cli.vuejs.org/guide/webpack.html#modifying-options-of-a-loader\n- For vite: pass it via @vitejs/plugin-vue options. See https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue#example-for-passing-options-to-vuecompiler-sfc";
		Object.defineProperty(e.config, "compilerOptions", {
			get() {
				return B(r), n;
			},
			set() {
				B(r);
			}
		});
	}
}
function fc(e) {
	if (g(e)) {
		let t = document.querySelector(e);
		return process.env.NODE_ENV !== "production" && !t && B(`Failed to mount app: mount target selector "${e}" returned null.`), t;
	}
	return process.env.NODE_ENV !== "production" && window.ShadowRoot && e instanceof window.ShadowRoot && e.mode === "closed" && B("mounting on a ShadowRoot with `{mode: \"closed\"}` may lead to unpredictable bugs"), e;
}
// node_modules/vue/dist/vue.runtime.esm-bundler.js
function pc() {
	ds();
}
process.env.NODE_ENV !== "production" && pc();
// src/assets/style.css?inline
var mc = "text{fill:#000;text-anchor:start;writing-mode:horizontal-tb;white-space:pre;direction:ltr;font-family:Arial,sans-serif;font-size:20px;font-weight:400}.street-name{text-anchor:middle;dominant-baseline:central;font-size:22.25px}.street-name-rtl,.count-text,.sum-text{direction:rtl}.count-text{font-size:28px}.sum-text{font-size:28px;font-weight:700}.metadata-text.bold{font-weight:700}.compass-text{fill:#666;text-anchor:middle}.compass-outline{fill:none;stroke:#666;stroke-width:2px}#legend_line_scale text{text-anchor:middle}.road-surface{fill:#ececec;stroke:none}.movement-arrow,.sum-line{fill:#000;stroke:none;width:2.45px;height:98px}.arm-number-circle{fill:none;stroke:#000;stroke-width:.6px}.outer-number{text-anchor:middle;dominant-baseline:central;fill:#faf6f6;font-size:60px;font-weight:250}.arm-number-text{text-anchor:middle;dominant-baseline:central}.qu-movement-arrow{fill:#fff;stroke:#000;stroke-width:3px}.cross-arrow-count{writing-mode:horizontal-tb;text-anchor:middle;dominant-baseline:auto;fill:#000;direction:ltr;font-family:Arial,sans-serif;font-size:28.2628px}", hc = class {
	svg;
	byId = /* @__PURE__ */ new Map();
	constructor(e) {
		this.svg = e;
		for (let t of e.querySelectorAll("[id]")) this.byId.set(t.id, t);
	}
	text(e, t) {
		let n = this.byId.get(e);
		n && (n.textContent = String(t ?? ""));
	}
	visible(e, t) {
		let n = this.byId.get(e);
		n && t !== void 0 && (t ? n.style.removeProperty("display") : n.style.display = "none");
	}
	rotate(e, t, n, r) {
		let i = this.byId.get(e);
		i && (t === void 0 ? i.removeAttribute("transform") : i.setAttribute("transform", `rotate(${t} ${n} ${r})`));
	}
	color(e, t) {
		let n = this.byId.get(e);
		n && (t === void 0 ? n.style.removeProperty("fill") : n.style.fill = t);
	}
	stroke(e, t) {
		let n = this.byId.get(e);
		n && (t === void 0 ? n.style.removeProperty("stroke") : n.style.stroke = t);
	}
	bold(e, t) {
		let n = this.byId.get(e);
		n && (t === void 0 ? n.style.removeProperty("font-weight") : n.style.fontWeight = t ? "bold" : "normal");
	}
}, gc = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg xmlns=\"http://www.w3.org/2000/svg\"\n     width=\"400mm\"\n     height=\"400mm\"\n     viewBox=\"0 0 1400 1400\">\n\n    <style>@import url(\"./style.css\");</style>\n    <g id=\"legend\">\n        <text id=\"legend_zeitraum\"\n              x=\"56\" y=\"1229.6622\"\n              class=\"metadata-text bold\">Tageswert</text>\n\n        <text id=\"legend_zaehlwert\"\n              x=\"56\" y=\"1255.6622\"\n              class=\"metadata-text\">hochgerechnet</text>\n\n        <text id=\"legend_verkehrsart_line0\"\n              x=\"56\" y=\"1307.6622\"\n              class=\"metadata-text bold\">FUSS</text>\n\n        <text id=\"legend_verkehrsart_line1\"\n              x=\"56\" y=\"1333.6622\"\n              class=\"metadata-text\">KFZ = Pkw + Lkw + Lz + Bus + Krad</text>\n\n        <text id=\"legend_verkehrsart_line2\"\n              x=\"56\" y=\"1359.6622\"\n              class=\"metadata-text\">SV = Lkw + Lz + Bus</text>\n        <text id=\"legend_verkehrsart_line3\"\n              x=\"56\" y=\"1385.6622\"\n              class=\"metadata-text\">GV = Lkw + Lz</text>\n\n        <text id=\"legend_zaehlstelle\"\n              x=\"1107.0699\" y=\"58.662277\"\n              class=\"metadata-text bold\">Zählstelle 99999</text>\n\n        <text id=\"legend_stadtbezirk\"\n              x=\"1107.0699\" y=\"84.662277\"\n              class=\"metadata-text\">Stadtbezirk 8</text>\n\n        <text id=\"legend_datum\"\n              x=\"1107.0699\" y=\"109.35678\"\n              class=\"metadata-text\">Zähldatum: 01.01.2026</text>\n\n        <g id=\"legend_compass\">\n            <path\n                    d=\"m 93.333333,93.333333 h 27.999997 l -14,-63 z\"\n                    class=\"compass-outline\" />\n\n            <text\n                    x=\"107.33477\"\n                    y=\"83.332977\"\n                    class=\"compass-text\">N</text>\n        </g>\n\n\n        <g id=\"legend_line_scale\">\n            <!-- Dreieck / Linienbreiten-Skala -->\n            <path id=\"legend_line_scale_path\"\n                  d=\"M 1190 1295\n           L 1316 1295\n           L 1316 1275\n           Z\"\n                  class=\"compass-outline\" />\n\n            <!-- Mittlere Markierung -->\n            <path\n                  d=\"M 1253 1295\n           L 1253 1285\"\n                  class=\"compass-outline\" />\n\n            <!-- Maximalwert -->\n            <text id=\"legend_line_scale_max\"\n                  x=\"1316\"\n                  y=\"1315\"\n                  class=\"metadata-text\"\n                  text-anchor=\"middle\">1000</text>\n\n            <!-- Halber Maximalwert -->\n            <text id=\"legend_line_scale_half\"\n                  x=\"1253\"\n                  y=\"1315\"\n                  class=\"metadata-text\"\n                  text-anchor=\"middle\">500</text>\n        </g>\n\n    </g>\n</svg>\n", _c = {
	center: "polygon",
	northArrow: "legend_compass",
	legend: {
		zeitraum: "legend_zeitraum",
		zaehlwert: "legend_zaehlwert",
		verkehrsart: "legend_verkehrsart_line0",
		verkehrsartFormel1: "legend_verkehrsart_line1",
		verkehrsartFormel2: "legend_verkehrsart_line2",
		verkehrsartFormel3: "legend_verkehrsart_line3"
	},
	metadata: {
		zaehlstelle: "legend_zaehlstelle",
		stadtbezirk: "legend_stadtbezirk",
		datum: "legend_datum"
	},
	scale: {
		group: "legend_line_scale",
		half: "legend_line_scale_half",
		max: "legend_line_scale_max"
	}
};
// src/core/SvgText.ts
function vc(e) {
	return typeof e == "object" ? e : { text: e };
}
function yc(e, t, n) {
	if (n === void 0) return !1;
	let r = vc(n);
	return e.visible(t, r.text !== void 0), e.text(t, r.text), e.color(t, r.color), e.bold(t, r.bold ?? !1), r.text !== void 0;
}
// src/core/SvgRenderer.ts
var bc = "image/svg+xml";
function xc() {
	let e = new DOMParser().parseFromString(gc, bc), t = /* @__PURE__ */ new Map();
	for (let n of e.querySelectorAll("[id]")) t.set(n.id, n);
	return t;
}
var Sc = xc();
function Cc(e, t, n) {
	let r = Sc.get(t);
	if (!r) throw Error(`[SVG] Legenden-Vorlage "${t}" nicht gefunden.`);
	let i = vc(n), a = r.cloneNode(!0);
	a.textContent = String(i.text ?? ""), i.bold !== void 0 && (a.style.fontWeight = i.bold ? "bold" : "normal"), i.color !== void 0 && (a.style.fill = i.color), e.append(a);
}
function wc(e, t, n, r, i) {
	let a = Sc.get("legend");
	if (!a) throw Error("[SVG] Legenden-Gruppe \"legend\" nicht gefunden.");
	let o = a.cloneNode(!1);
	for (let [e, t] of Object.entries(_c.legend)) {
		let r = n[e];
		r !== void 0 && Cc(o, t, r);
	}
	for (let [e, n] of Object.entries(_c.metadata)) {
		let r = t[e];
		r !== void 0 && Cc(o, n, r);
	}
	if (r === !0) {
		let e = Sc.get(_c.northArrow);
		if (!e) throw Error("[SVG] Nordpfeil-Vorlage nicht gefunden.");
		o.append(e.cloneNode(!0));
	}
	if (i !== void 0) {
		let e = Sc.get(_c.scale.group);
		if (!e) throw Error("[SVG] Skalen-Vorlage nicht gefunden.");
		let t = e.cloneNode(!0);
		o.append(t);
		let n = new hc(t);
		n.text(_c.scale.half, i.half), n.text(_c.scale.max, i.max);
	}
	o.childElementCount > 0 && e.append(o);
}
// src/core/SvgRuntime.ts
function Tc(e, t, n) {
	if (!e) return;
	e.replaceChildren();
	let r = document.createElementNS("http://www.w3.org/2000/svg", "svg");
	r.setAttribute("xmlns", "http://www.w3.org/2000/svg"), r.setAttribute("viewBox", "0 0 1400 1400"), r.style.display = "block", r.style.width = "100%", r.style.height = "auto";
	let i = document.createElementNS("http://www.w3.org/2000/svg", "style");
	return i.setAttribute(`data-${n.toLowerCase()}-styles`, ""), i.textContent = t, r.append(i), e.append(r), r;
}
function Ec(e) {
	if (!e) throw Error("SVG noch nicht erstellt");
	let t = e.cloneNode(!0);
	return t.style.removeProperty("display"), t.style.removeProperty("width"), t.style.removeProperty("height"), t.setAttribute("width", "400mm"), t.setAttribute("height", "400mm"), new Blob([new XMLSerializer().serializeToString(t)], { type: "image/svg+xml;charset=utf-8" });
}
// src/core/ZodProps.ts
function Dc(e) {
	return Object.keys(e.shape);
}
function Oc(e) {
	return e.issues.flatMap((e) => e.code === "unrecognized_keys" ? e.keys.map((t) => ({
		field: [...e.path, t].join("."),
		message: `Unbekanntes Feld: ${t}`
	})) : [{
		field: e.path.join("."),
		message: e.message
	}]);
}
// node_modules/zod/v4/core/util.js
function kc(e) {
	let t = Object.values(e).filter((e) => typeof e == "number");
	return Object.entries(e).filter(([e, n]) => t.indexOf(+e) === -1).map(([e, t]) => t);
}
function Ac(e, t = "|") {
	return e.map((e) => el(e)).join(t);
}
function jc(e, t) {
	return typeof t == "bigint" ? t.toString() : t;
}
var Mc = class {
	constructor(e) {
		this._getter = e, this._value = void 0;
	}
	get value() {
		let e = this._getter;
		return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
	}
};
function Nc(e) {
	return new Mc(e);
}
function Pc(e) {
	return e == null;
}
function Fc(e) {
	let t = +!!e.startsWith("^"), n = e.endsWith("$") ? e.length - 1 : e.length;
	return e.slice(t, n);
}
function Ic(e, t) {
	let n = e / t, r = Math.round(n), i = 4 * 2 ** -52 * Math.max(Math.abs(n), 1);
	return Math.abs(n - r) < i ? 0 : n - r;
}
function Lc(e, t, n) {
	Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}
function Rc(e) {
	let t = Object.getOwnPropertyDescriptor(e, "shape");
	return t?.get ? t.get.raw : t?.value;
}
function zc(e) {
	return Rc(e._zod.def) ?? e._zod.def.shape;
}
function Bc(e, t, n) {
	Object.defineProperty(e, t, {
		get() {
			let e = n();
			return Lc(this, t, e), e;
		},
		enumerable: !0,
		configurable: !0
	});
}
function Vc(e, t, n) {
	t in e ? Lc(e, t, n) : e[t] = n;
}
function Hc(e, t, n, r) {
	let i = zc(t);
	for (let a of n) {
		let n = Object.getOwnPropertyDescriptor(i, a);
		n.enumerable && (n.get ? Bc(e, a, () => {
			let e = t._zod.def.shape[a];
			return r ? r(e, a) : e;
		}) : Vc(e, a, r ? r(n.value, a) : n.value));
	}
}
function Uc(e, t) {
	for (let n of Reflect.ownKeys(t)) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.enumerable && (r.get ? Bc(e, n, () => t[n]) : Vc(e, n, r.value));
	}
}
function V(...e) {
	let t = {};
	for (let n of e) {
		let e = Object.getOwnPropertyDescriptors(n);
		Object.assign(t, e);
	}
	return Object.defineProperties({}, t);
}
function Wc(e) {
	return JSON.stringify(e);
}
function Gc(e) {
	return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var Kc = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function qc(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var Jc = /* @__PURE__*/ Nc(() => {
	if (Ul.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
	try {
		return Function(""), !0;
	} catch {
		return !1;
	}
});
function Yc(e) {
	if (qc(e) === !1) return !1;
	let t = e.constructor;
	if (t === void 0 || typeof t != "function") return !0;
	let n = t.prototype;
	return qc(n) !== !1 && Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") !== !1;
}
function Xc(e) {
	return Yc(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var Zc = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function Qc(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function $c(e, t, n) {
	let r = new e._zod.constr(t ?? e._zod.def);
	return (!t || n?.parent) && (r._zod.parent = e), r;
}
function H(e) {
	let t = e;
	if (!t) return {};
	if (typeof t == "string") return { error: () => t };
	if (t?.message !== void 0) {
		if (t?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
		t.error = t.message;
	}
	return delete t.message, typeof t.error == "string" ? {
		...t,
		error: () => t.error
	} : t;
}
function el(e) {
	return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function tl(e) {
	return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var nl = {
	safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
	int32: [-2147483648, 2147483647],
	uint32: [0, 4294967295],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, rl = {
	int64: [/* @__PURE__*/ BigInt("-9223372036854775808"), /* @__PURE__*/ BigInt("9223372036854775807")],
	uint64: [/* @__PURE__*/ BigInt(0), /* @__PURE__*/ BigInt("18446744073709551615")]
};
function il(e, t) {
	let n = e._zod.def, r = n.checks;
	if (r && r.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements");
	let i = {};
	return Hc(i, e, al(e, t)), $c(e, V(n, {
		shape: i,
		checks: []
	}));
}
function al(e, t) {
	let n = zc(e), r = [];
	for (let e of Reflect.ownKeys(t)) {
		if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable) throw Error(`Unrecognized key: "${String(e)}"`);
		t[e] && r.push(e);
	}
	return r;
}
function ol(e, t) {
	let n = e._zod.def, r = n.checks;
	if (r && r.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements");
	let i = new Set(al(e, t)), a = {};
	return Hc(a, e, Reflect.ownKeys(zc(e)).filter((e) => !i.has(e))), $c(e, V(n, {
		shape: a,
		checks: []
	}));
}
function sl(e, t) {
	if (!Yc(t)) throw Error("Invalid input to extend: expected a plain object");
	let n = e._zod.def.checks;
	if (n && n.length > 0) {
		let n = zc(e);
		for (let e of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, e) !== void 0) throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	}
	return $c(e, V(e._zod.def, { shape: cl(e, t) }));
}
function cl(e, t) {
	let n = {};
	return Hc(n, e, Reflect.ownKeys(zc(e))), Uc(n, t), n;
}
function ll(e, t) {
	if (!Yc(t)) throw Error("Invalid input to safeExtend: expected a plain object");
	return $c(e, V(e._zod.def, { shape: cl(e, t) }));
}
function ul(e, t) {
	if (!t?._zod?.def) throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
	if (e._zod.def.checks?.length) throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
	let n = {};
	return Hc(n, e, Reflect.ownKeys(zc(e))), Hc(n, t, Reflect.ownKeys(zc(t))), $c(e, V(e._zod.def, {
		shape: n,
		get catchall() {
			return t._zod.def.catchall;
		},
		checks: t._zod.def.checks ?? []
	}));
}
function dl(e, t, n, r = "partial") {
	let i = t._zod.def.checks;
	if (i && i.length > 0) throw Error(`.${r}() cannot be used on object schemas containing refinements`);
	let a = n ? new Set(al(t, n)) : void 0, o = {};
	return Hc(o, t, Reflect.ownKeys(zc(t)), e && ((t, n) => a && !a.has(n) ? t : new e({
		type: "optional",
		innerType: t
	}))), $c(t, V(t._zod.def, {
		shape: o,
		checks: []
	}));
}
function fl(e, t, n) {
	let r = n ? new Set(al(t, n)) : void 0, i = {};
	return Hc(i, t, Reflect.ownKeys(zc(t)), (t, n) => r && !r.has(n) ? t : new e({
		type: "nonoptional",
		innerType: t
	})), $c(t, V(t._zod.def, { shape: i }));
}
function pl(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
	return !1;
}
function ml(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue === !1) return !0;
	return !1;
}
function hl(e, t) {
	return t.map((t) => {
		var n;
		return (n = t).path ?? (n.path = []), t.path.unshift(e), t;
	});
}
function gl(e) {
	return typeof e == "string" ? e : e?.message;
}
function _l(e) {
	let t = [];
	for (let n of e ?? []) {
		let e = n._zod.def;
		if (!/_(length|size)$|_equals$/.test(e.check)) break;
		let r = e.maximum ?? e.length ?? e.size;
		r >= 0 && t.push([r, n]);
	}
	return t;
}
function vl(e, t, n) {
	var r;
	for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function yl(e, t, n) {
	var r;
	let i = e.inst?._zod?.traits;
	i?.has("$ZodType") && (i.has("$ZodCheck") ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst);
	let a = e.schema === e.inst ? void 0 : e.schema?._zod.def?.error, o = e.message ? e.message : gl(e.inst?._zod.def?.error?.(e)) ?? gl(a?.(e)) ?? gl(t?.error?.(e)) ?? gl(n.customError?.(e)) ?? gl(n.localeError?.(e)) ?? "Invalid input", s = {};
	for (let t of Object.keys(e)) t !== "inst" && t !== "schema" && t !== "continue" && t !== "input" && t !== "__proto__" && (s[t] = e[t]);
	return s.path ??= [], s.message = o, t?.reportInput && (s.input = e.input), s;
}
var bl = /[\uD800-\uDBFF]/;
function xl(e) {
	let t = e.length;
	if (!bl.test(e)) return t;
	let n = t;
	for (let r = 0; r < t - 1; r++) (e.charCodeAt(r) & 64512) == 55296 && (e.charCodeAt(r + 1) & 64512) == 56320 && (n--, r++);
	return n;
}
function Sl(e) {
	return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Cl(e) {
	let t = typeof e;
	switch (t) {
		case "number": return Number.isNaN(e) ? "nan" : "number";
		case "object": {
			if (e === null) return "null";
			if (Array.isArray(e)) return "array";
			let t = e;
			if (t && Object.getPrototypeOf(t) !== Object.prototype && "constructor" in t && t.constructor) return t.constructor.name;
		}
	}
	return t;
}
function wl(...e) {
	let [t, n, r] = e;
	return typeof t == "string" ? {
		message: t,
		code: "custom",
		input: n,
		inst: r
	} : { ...t };
}
function Tl(e, t) {
	for (let n in t) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.get ? Object.defineProperty(e, n, {
			...r,
			enumerable: !1
		}) : kl(e, n, r.value);
	}
}
function El(e, t, n, r = !0) {
	return Object.defineProperty(e, t, {
		configurable: !0,
		writable: !0,
		enumerable: r,
		value: n
	}), n;
}
function Dl(e, t, n) {
	return El(e, t, n, !1);
}
/* @__NO_SIDE_EFFECTS__ */
function Ol(e, t) {
	for (let n in e) {
		let r = e[n];
		Object.defineProperty(t, n, {
			configurable: !0,
			enumerable: !0,
			get() {
				return El(this, n, r(this));
			},
			set(e) {
				El(this, n, e);
			}
		});
	}
	return t;
}
function kl(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		get() {
			return this == null ? n : El(this, t, n.bind(this));
		},
		set(e) {
			El(this, t, e);
		}
	});
}
function Al(e, t) {
	let n = Object.getPrototypeOf(e);
	return t in n ? void 0 : n;
}
var jl, Ml = !1, Nl = {
	configurable: !0,
	get() {
		Ml = !0;
	}
};
function U(e, t, n) {
	let r = Object.getPrototypeOf(e._zod);
	t in r && jl !== e._zod ? jl = void 0 : (jl = e._zod, Object.defineProperty(r, t, {
		configurable: !0,
		get() {
			Object.defineProperty(this, t, Nl);
			let e = Ml;
			Ml = !1;
			try {
				let r = n(this);
				return Ml ? delete this[t] : Object.defineProperty(this, t, {
					configurable: !0,
					writable: !0,
					value: r
				}), Ml ||= e, r;
			} catch (n) {
				throw delete this[t], Ml ||= e, n;
			}
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				value: e
			});
		}
	}));
}
function Pl(e, t, n, r) {
	let i = Al(e, t);
	i && Object.defineProperty(i, t, {
		configurable: !0,
		get() {
			let e = {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: void 0
			};
			return Object.defineProperty(this, t, e), e.value = n(this), Object.defineProperty(this, t, e), e.value;
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: e
			});
		}
	});
}
var Fl = "~constantCatch";
function Il(e) {
	let t = () => e;
	return t[Fl] = !0, t;
}
// node_modules/zod/v4/core/core.js
var Ll, Rl = {
	value: void 0,
	enumerable: !1
}, zl = "captureStackTrace" in Error ? Error : null;
function Bl(e) {
	let t = zl;
	if (t) {
		let n = t.stackTraceLimit;
		if (typeof n == "number") {
			try {
				t.stackTraceLimit = 0;
			} catch {
				return zl = null, new e();
			}
			try {
				return new e();
			} finally {
				t.stackTraceLimit = n;
			}
		}
	}
	return new e();
}
/* @__NO_SIDE_EFFECTS__ */
function W(e, t, n, r) {
	let i = {};
	function a(e) {
		this.def = e, this.constr = d, this.traits = /* @__PURE__ */ new Set();
	}
	a.prototype = i;
	let o = n, s = o && /* @__PURE__ */ new WeakSet();
	function c(n, r) {
		if (!n._zod) {
			Rl.value = new a(r);
			try {
				Object.defineProperty(n, "_zod", Rl);
			} finally {
				Rl.value = void 0;
			}
		} else if (n._zod.traits.has(e)) return;
		if (n._zod.traits.add(e), t(n, r), s) {
			let e = Object.getPrototypeOf(n), t = n._zod.constr.prototype, r = e;
			for (; r && r !== t;) r = Object.getPrototypeOf(r);
			let i = r ?? e;
			s.has(i) || (s.add(i), Tl(i, o));
		}
		let i = d.prototype;
		for (let e in i) Object.prototype.hasOwnProperty.call(i, e) && (e in n || (n[e] = i[e].bind(n)));
	}
	let l = r?.Parent ?? Object;
	class u extends l {}
	Object.defineProperty(u, "name", { value: e });
	function d(e) {
		let t = r?.Parent ? Bl(u) : this;
		c(t, e);
		let n = t._zod.deferred;
		if (n) {
			for (let e of n) e();
			t._zod.deferred = void 0;
		}
		let i = globalThis.__zod_globalConfig?.postProcessor;
		return i && i(t), t;
	}
	return Object.defineProperty(d, "init", { value: c }), Object.defineProperty(d, Symbol.hasInstance, { value: (t) => r?.Parent && t instanceof r.Parent ? !0 : t?._zod?.traits?.has(e) }), Object.defineProperty(d, "name", { value: e }), d;
}
var Vl = class extends Error {
	constructor() {
		super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
	}
}, Hl = class extends Error {
	constructor(e) {
		super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
	}
};
(Ll = globalThis).__zod_globalConfig ?? (Ll.__zod_globalConfig = {});
var Ul = globalThis.__zod_globalConfig;
function Wl(e) {
	return e && Object.assign(Ul, e), Ul;
}
// node_modules/zod/v4/core/errors.js
function Gl() {
	let e = this._zod;
	return e.message ??= JSON.stringify(e.def, jc, 2), e.message;
}
function Kl(e) {
	this._zod.message = e;
}
var ql = {
	get: Gl,
	set: Kl,
	enumerable: !0,
	configurable: !0
}, Jl = {
	value: void 0,
	enumerable: !1
}, Yl = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), Xl = /* @__PURE__ */ W("$ZodError", (e, t) => {
	e.name = "$ZodError", Jl.value = t, Object.defineProperty(e, "issues", Jl), Jl.value = void 0, Object.defineProperty(e, "message", ql);
	let n = Object.getPrototypeOf(e);
	Yl.has(n) || (Yl.add(n), Object.defineProperty(n, "toString", {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = () => this.message;
			return Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	}));
});
function Zl(e, t, n) {
	return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
		value: n(),
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : e[t] = n()), e[t];
}
function Ql(e, t = (e) => e.message) {
	let n = {}, r = [];
	for (let i of e.issues) i.path.length > 0 ? Zl(n, i.path[0], () => []).push(t(i)) : r.push(t(i));
	return {
		formErrors: r,
		fieldErrors: n
	};
}
function $l(e, t = (e) => e.message) {
	let n = { _errors: [] }, r = (e, i = []) => {
		for (let a of e.issues) if (a.code === "invalid_union" && a.errors.length) a.errors.map((e) => r({ issues: e }, [...i, ...a.path]));
		else if (a.code === "invalid_key") r({ issues: a.issues }, [...i, ...a.path]);
		else if (a.code === "invalid_element") r({ issues: a.issues }, [...i, ...a.path]);
		else {
			let e = [...i, ...a.path];
			if (e.length === 0) n._errors.push(t(a));
			else {
				let r = n, i = 0;
				for (; i < e.length;) {
					let n = e[i], o = i === e.length - 1;
					if (n === "_errors") {
						o && r._errors.push(t(a)), i++;
						continue;
					}
					Object.prototype.hasOwnProperty.call(r, n) || Object.defineProperty(r, n, {
						value: { _errors: [] },
						enumerable: !0,
						writable: !0,
						configurable: !0
					});
					let s = r[n];
					o && s._errors.push(t(a)), r = s, i++;
				}
			}
		}
	};
	return r(e), n;
}
// node_modules/zod/v4/core/parse.js
function eu(e, t) {
	return {
		callee: t?.callee ?? e,
		Err: t?.Err
	};
}
var tu = (e) => {
	let t = (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !1
		} : { async: !1 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise) throw new Vl();
		if (s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => yl(e, o, Wl())));
			throw Kc(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, nu = (e) => {
	let t = async (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !0
		} : { async: !0 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise && (s = await s), s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => yl(e, o, Wl())));
			throw Kc(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, ru = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		async: !1
	} : { async: !1 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	if (a instanceof Promise) throw new Vl();
	return a.issues.length ? iu(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
};
function iu(e, t, n) {
	let r;
	return {
		success: !1,
		get error() {
			return r || (r = new e(t.map((e) => yl(e, n, Wl()))), t = void 0, n = void 0), r;
		},
		set error(e) {
			r = e, t = void 0, n = void 0;
		}
	};
}
var au = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		async: !0
	} : { async: !0 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	return a instanceof Promise && (a = await a), a.issues.length ? iu(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
}, ou = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), su = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), cu = ((e, t, n) => {
	let r = e._zod.bag.validator;
	if (r !== void 0) {
		if (r(t) !== ou) return !0;
		if (r.definite === !0 && n === void 0) return !1;
	}
	return lu(e, t, n);
});
function lu(e, t, n) {
	let r = n ? {
		...n,
		async: !1,
		abortEarly: !0
	} : {
		async: !1,
		abortEarly: !0
	}, i = e._zod.bag.fallbackRun, a;
	if (i ? (r[su] = !0, a = i({
		value: t,
		issues: []
	}, r)) : a = e._zod.run({
		value: t,
		issues: []
	}, r), a instanceof Promise) throw new Vl();
	return a.issues.length === 0;
}
var uu = async (e, t, n) => {
	let r = n ? {
		...n,
		async: !0,
		abortEarly: !0
	} : {
		async: !0,
		abortEarly: !0
	}, i = e._zod.run({
		value: t,
		issues: []
	}, r);
	return i instanceof Promise && (i = await i), i.issues.length === 0;
}, du = (e) => {
	let t = tu(e), n = (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return t(e, r, o, eu(n, a));
	};
	return n;
}, fu = (e) => {
	let t = tu(e), n = (e, r, i, a) => t(e, r, i, eu(n, a));
	return n;
}, pu = (e) => {
	let t = nu(e), n = async (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return await t(e, r, o, eu(n, a));
	};
	return n;
}, mu = (e) => {
	let t = nu(e), n = async (e, r, i, a) => await t(e, r, i, eu(n, a));
	return n;
}, hu = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return ru(e)(t, n, i);
}, gu = (e) => (t, n, r) => ru(e)(t, n, r), _u = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return au(e)(t, n, i);
}, vu = (e) => async (t, n, r) => au(e)(t, n, r), yu = /^[cC][0-9a-z]{6,}$/, bu = /^[0-9a-z]+$/, xu = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Su = /^[0-9a-vA-V]{20}$/, Cu = /^[A-Za-z0-9]{27}$/, wu = /^[a-zA-Z0-9_-]{21}$/;
function Tu(e) {
	return RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Eu = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Du = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Ou = (e) => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, ku = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Au = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function ju() {
	return new RegExp(Au, "u");
}
var Mu = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Nu = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Pu = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Fu = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Iu = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Lu = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Ru = /^https?$/, zu = /^\+[1-9]\d{6,14}$/, Bu = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Vu(e) {
	return RegExp(`^${e}$`);
}
var Hu = /*@__PURE__*/ Vu(Bu);
function Uu(e) {
	let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
	return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Wu(e) {
	return RegExp(`^${Uu(e)}$`);
}
function Gu(e) {
	let t = ["Z"];
	e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
	let n = `${Uu({
		precision: e.precision,
		seconds: !0
	})}(?:${t.join("|")})`, r = e.local ? `${n}|${Uu({ precision: e.precision })}` : n;
	return RegExp(`^${Bu}T(?:${r})$`);
}
var Ku = /^[\s\S]{0,}$/, qu = /^-?\d+(?:\.\d+)?$/, Ju = /^(?:true|false)$/i, Yu = /^[^A-Z]*$/, Xu = /^[^a-z]*$/, G = /*@__PURE__*/ W("$ZodCheck", (e, t) => {
	var n;
	e._zod ??= {}, e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), Zu = (e) => {
	let t = e.value;
	return !Pc(t) && t.length !== void 0;
}, Qu = {
	number: "number",
	bigint: "bigint",
	object: "date"
}, $u = /*@__PURE__*/ W("$ZodCheckLessThan", (e, t) => {
	G.init(e, t);
	let n = Qu[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
			origin: Qu[typeof r.value] ?? n,
			code: "too_big",
			maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), ed = /*@__PURE__*/ W("$ZodCheckGreaterThan", (e, t) => {
	G.init(e, t);
	let n = Qu[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
			origin: Qu[typeof r.value] ?? n,
			code: "too_small",
			minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), td = /*@__PURE__*/ W("$ZodCheckMultipleOf", (e, t) => {
	G.init(e, t), e._zod.check = (n) => {
		if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
		(typeof n.value == "bigint" ? t.value !== BigInt(0) && n.value % t.value === BigInt(0) : Ic(n.value, t.value) === 0) || n.issues.push({
			origin: typeof n.value,
			code: "not_multiple_of",
			divisor: t.value,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), nd = /*@__PURE__*/ W("$ZodCheckNumberFormat", (e, t) => {
	G.init(e, t), t.format = t.format || "float64";
	let n = t.format?.includes("int"), r = n ? "int" : "number", [i, a] = nl[t.format];
	e._zod.check = (o) => {
		let s = o.value;
		if (n) {
			if (!Number.isInteger(s)) {
				o.issues.push({
					expected: r,
					format: t.format,
					code: "invalid_type",
					continue: !1,
					input: s,
					inst: e
				});
				return;
			}
			if (!Number.isSafeInteger(s)) {
				s > 0 ? o.issues.push({
					input: s,
					code: "too_big",
					maximum: 2 ** 53 - 1,
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				}) : o.issues.push({
					input: s,
					code: "too_small",
					minimum: -(2 ** 53 - 1),
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				});
				return;
			}
		}
		s < i && o.issues.push({
			origin: "number",
			input: s,
			code: "too_small",
			minimum: i,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		}), s > a && o.issues.push({
			origin: "number",
			input: s,
			code: "too_big",
			maximum: a,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		});
	};
}), rd = /*@__PURE__*/ W("$ZodCheckMaxLength", (e, t) => {
	var n;
	G.init(e, t), (n = e._zod.def).when ?? (n.when = Zu), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i > t.maximum ? xl(r) : i) <= t.maximum) return;
		let a = Sl(r);
		n.issues.push({
			origin: a,
			code: "too_big",
			maximum: t.maximum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), id = /*@__PURE__*/ W("$ZodCheckMinLength", (e, t) => {
	var n;
	G.init(e, t), (n = e._zod.def).when ?? (n.when = Zu), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i >= t.minimum && i < t.minimum * 2 ? xl(r) : i) >= t.minimum) return;
		let a = Sl(r);
		n.issues.push({
			origin: a,
			code: "too_small",
			minimum: t.minimum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), ad = /*@__PURE__*/ W("$ZodCheckLengthEquals", (e, t) => {
	var n;
	G.init(e, t), (n = e._zod.def).when ?? (n.when = Zu), e._zod.check = (n) => {
		let r = n.value, i = r.length, a = typeof r == "string" && i >= t.length && i <= t.length * 2 ? xl(r) : i;
		if (a === t.length) return;
		let o = Sl(r), s = a > t.length;
		n.issues.push({
			origin: o,
			...s ? {
				code: "too_big",
				maximum: t.length
			} : {
				code: "too_small",
				minimum: t.length
			},
			inclusive: !0,
			exact: !0,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), od = /*@__PURE__*/ W("$ZodCheckStringFormat", (e, t) => {
	var n, r;
	G.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: t.format,
			input: n.value,
			...t.pattern ? { pattern: t.pattern.toString() } : {},
			inst: e,
			continue: !t.abort
		});
	}) : (r = e._zod).check ?? (r.check = () => {});
}), sd = /*@__PURE__*/ W("$ZodCheckRegex", (e, t) => {
	od.init(e, t), e._zod.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "regex",
			input: n.value,
			pattern: t.pattern.toString(),
			inst: e,
			continue: !t.abort
		});
	};
}), cd = /*@__PURE__*/ W("$ZodCheckLowerCase", (e, t) => {
	t.pattern ??= Yu, od.init(e, t);
}), ld = /*@__PURE__*/ W("$ZodCheckUpperCase", (e, t) => {
	t.pattern ??= Xu, od.init(e, t);
}), ud = /*@__PURE__*/ W("$ZodCheckIncludes", (e, t) => {
	G.init(e, t);
	let n = Qc(t.includes);
	t.pattern = new RegExp(typeof t.position == "number" ? `^.{${t.position},}${n}` : n), e._zod.check = (n) => {
		n.value.includes(t.includes, t.position) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "includes",
			includes: t.includes,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), dd = /*@__PURE__*/ W("$ZodCheckStartsWith", (e, t) => {
	G.init(e, t);
	let n = RegExp(`^${Qc(t.prefix)}.*`);
	t.pattern ??= n, e._zod.check = (n) => {
		n.value.startsWith(t.prefix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "starts_with",
			prefix: t.prefix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), fd = /*@__PURE__*/ W("$ZodCheckEndsWith", (e, t) => {
	G.init(e, t);
	let n = RegExp(`.*${Qc(t.suffix)}$`);
	t.pattern ??= n, e._zod.check = (n) => {
		n.value.endsWith(t.suffix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "ends_with",
			suffix: t.suffix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), pd = /*@__PURE__*/ W("$ZodCheckOverwrite", (e, t) => {
	G.init(e, t), e._zod.check = (e) => {
		e.value = t.tx(e.value);
	};
}), md = class {
	constructor(e = [], t = {}) {
		this.content = [], this.indent = 0, this.args = e, this.closed = t;
	}
	indented(e) {
		this.indent += 1;
		try {
			e(this);
		} finally {
			--this.indent;
		}
	}
	write(e) {
		if (typeof e == "function") {
			e(this, { execution: "sync" }), e(this, { execution: "async" });
			return;
		}
		let t = e.split("\n").filter((e) => e), n = Math.min(...t.map((e) => e.length - e.trimStart().length)), r = t.map((e) => e.slice(n)).map((e) => " ".repeat(this.indent * 2) + e);
		for (let e of r) this.content.push(e);
	}
	compile() {
		let e = Function, t = this?.content ?? [""];
		return new e(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${t.join("\n")}\n};`)(...Object.values(this.closed));
	}
}, hd = {
	major: 4,
	minor: 6,
	patch: 7
}, K = /*@__PURE__*/ W("$ZodType", (e, t) => {
	var n;
	e ??= {}, e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = hd;
	let r = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...r ?? []] : r?.length ? [...r] : [];
	for (let t of i) for (let n of t._zod.onattach) n(e);
	if (i.length === 0) (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
		e._zod.run = e._zod.parse;
	});
	else {
		let t = (t, n, r) => {
			if (t.memo) return t;
			let i = pl(t), a;
			for (let o of n) {
				if (o._zod.def.when) {
					if (ml(t) || !o._zod.def.when(t)) continue;
				} else if (i) continue;
				let n = t.issues.length, s = o._zod.check(t);
				if (s instanceof Promise && r?.async === !1) throw new Vl();
				if (a || s instanceof Promise) a = (a ?? Promise.resolve()).then(async () => {
					await s, t.issues.length !== n && (vl(t.issues, n, e), i ||= pl(t, n));
				});
				else {
					if (t.issues.length === n) continue;
					vl(t.issues, n, e), i ||= pl(t, n);
				}
			}
			return a ? a.then(() => t) : t;
		}, n = (n, r, a) => {
			if (pl(n)) return n.aborted = !0, n;
			let o = t(r, i, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new Vl();
				return o.then((t) => e._zod.parse(t, a));
			}
			return e._zod.parse(o, a);
		};
		e._zod.run = (r, a) => {
			if (a.skipChecks) return e._zod.parse(r, a);
			if (a.direction === "backward") {
				let t = e._zod.parse({
					value: r.value,
					issues: []
				}, {
					...a,
					skipChecks: !0
				});
				return t instanceof Promise ? t.then((e) => n(e, r, a)) : n(t, r, a);
			}
			let o = e._zod.parse(r, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new Vl();
				return o.then((e) => t(e, i, a));
			}
			return t(o, i, a);
		};
	}
}, {
	get "~standard"() {
		return Dl(this, "~standard", vd(this));
	},
	set "~standard"(e) {
		El(this, "~standard", e);
	}
}), gd = (e, t) => e.issues.length ? { issues: e.issues.map((e) => yl(e, t, Wl())) } : { value: e.value };
async function _d(e, t) {
	let n = { async: !0 };
	return gd(await e._zod.run({
		value: t,
		issues: []
	}, n), n);
}
function vd(e) {
	return {
		validate: (t) => {
			let n = { async: !1 };
			try {
				let r = e._zod.run({
					value: t,
					issues: []
				}, n);
				if (!(r instanceof Promise)) return gd(r, n);
			} catch {}
			return _d(e, t);
		},
		vendor: "zod",
		version: 1
	};
}
var yd = /*@__PURE__*/ W("$ZodString", (e, t) => {
	K.init(e, t), e._zod.pattern = t.pattern ?? Ku, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = String(n.value);
		} catch {}
		return typeof n.value == "string" || n.issues.push({
			expected: "string",
			code: "invalid_type",
			input: n.value,
			inst: e
		}), n;
	};
}), q = /*@__PURE__*/ W("$ZodStringFormat", (e, t) => {
	od.init(e, t), yd.init(e, t);
}), bd = /*@__PURE__*/ W("$ZodGUID", (e, t) => {
	t.pattern ??= Du, q.init(e, t);
}), xd = /*@__PURE__*/ W("$ZodUUID", (e, t) => {
	if (t.version) {
		let e = {
			v1: 1,
			v2: 2,
			v3: 3,
			v4: 4,
			v5: 5,
			v6: 6,
			v7: 7,
			v8: 8
		}[t.version];
		if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
		t.pattern ??= Ou(e);
	} else t.pattern ??= Ou();
	q.init(e, t);
}), Sd = /*@__PURE__*/ W("$ZodEmail", (e, t) => {
	t.pattern ??= ku, q.init(e, t);
});
function Cd(e) {
	try {
		return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
	} catch {
		return !1;
	}
}
function wd(e, t) {
	return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? Cd(e) || 2 : Td(e, t);
}
function Td(e, t) {
	if (!t.normalize && t.protocol?.source === Ru.source && !/^https?:\/\//i.test(e)) return 1;
	try {
		if (typeof URL < "u") {
			let t = URL;
			if (typeof t.parse == "function") return t.parse(e) ?? 2;
		}
		return new URL(e);
	} catch {
		return 2;
	}
}
var Ed = /[\t\n\r]/g;
function Dd(e) {
	return e.replace(Ed, "");
}
function Od(e, t) {
	return t.lastIndex = 0, t.test(e.hostname);
}
function kd(e, t) {
	return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var Ad = /*@__PURE__*/ W("$ZodURL", (e, t) => {
	q.init(e, t), e._zod.check = (n) => {
		try {
			let r = n.value.trim(), i = wd(r, t);
			if (i === 1) {
				n.issues.push({
					code: "invalid_format",
					format: "url",
					note: "Invalid URL format",
					input: n.value,
					inst: e,
					continue: !t.abort
				});
				return;
			}
			if (i === 2) {
				n.issues.push({
					code: "invalid_format",
					format: "url",
					input: n.value,
					inst: e,
					continue: !t.abort
				});
				return;
			}
			if (i === !0) {
				n.value = Dd(r);
				return;
			}
			t.hostname && !Od(i, t.hostname) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: t.hostname.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), t.protocol && !kd(i, t.protocol) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: t.protocol.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), n.value = t.normalize ? i.href : Dd(r);
			return;
		} catch {
			n.issues.push({
				code: "invalid_format",
				format: "url",
				input: n.value,
				inst: e,
				continue: !t.abort
			});
		}
	};
}), jd = /*@__PURE__*/ W("$ZodEmoji", (e, t) => {
	t.pattern ??= ju(), q.init(e, t);
}), Md = /*@__PURE__*/ W("$ZodNanoID", (e, t) => {
	if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw Error(`Invalid nanoid length: ${t.length}`);
	t.pattern ??= t.length === void 0 ? wu : Tu(t.length), q.init(e, t);
}), Nd = /*@__PURE__*/ W("$ZodCUID", (e, t) => {
	t.pattern ??= yu, q.init(e, t);
}), Pd = /*@__PURE__*/ W("$ZodCUID2", (e, t) => {
	t.pattern ??= bu, q.init(e, t);
}), Fd = /*@__PURE__*/ W("$ZodULID", (e, t) => {
	t.pattern ??= xu, q.init(e, t);
}), Id = /*@__PURE__*/ W("$ZodXID", (e, t) => {
	t.pattern ??= Su, q.init(e, t);
}), Ld = /*@__PURE__*/ W("$ZodKSUID", (e, t) => {
	t.pattern ??= Cu, q.init(e, t);
}), Rd = /*@__PURE__*/ W("$ZodISODateTime", (e, t) => {
	t.pattern ??= Gu(t), q.init(e, t);
}), zd = /*@__PURE__*/ W("$ZodISODate", (e, t) => {
	t.pattern ??= Hu, q.init(e, t);
}), Bd = /*@__PURE__*/ W("$ZodISOTime", (e, t) => {
	t.pattern ??= Wu(t), q.init(e, t);
}), Vd = /*@__PURE__*/ W("$ZodISODuration", (e, t) => {
	t.pattern ??= Eu, q.init(e, t);
}), Hd = /*@__PURE__*/ W("$ZodIPv4", (e, t) => {
	t.pattern ??= Mu, q.init(e, t);
}), Ud = /^[0-9a-fA-F:.]+$/;
function Wd(e) {
	return Ud.test(e) ? Cd(`http://[${e}]`) : !1;
}
var Gd = /*@__PURE__*/ W("$ZodIPv6", (e, t) => {
	t.pattern ??= Nu, q.init(e, t), e._zod.check = (n) => {
		Wd(n.value) || n.issues.push({
			code: "invalid_format",
			format: "ipv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Kd = /*@__PURE__*/ W("$ZodCIDRv4", (e, t) => {
	t.pattern ??= Pu, q.init(e, t);
});
function qd(e) {
	let t = e.split("/");
	if (t.length !== 2) return !1;
	let [n, r] = t;
	if (!r) return !1;
	let i = Number(r);
	return `${i}` !== r || i < 0 || i > 128 ? !1 : Wd(n);
}
var Jd = /*@__PURE__*/ W("$ZodCIDRv6", (e, t) => {
	t.pattern ??= Fu, q.init(e, t), e._zod.check = (n) => {
		qd(n.value) || n.issues.push({
			code: "invalid_format",
			format: "cidrv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
});
function Yd(e) {
	if (e === "") return !0;
	if (/\s/.test(e) || e.length % 4 != 0) return !1;
	try {
		return atob(e), !0;
	} catch {
		return !1;
	}
}
var Xd = /^[0-9a-zA-Z+/]*={0,2}$/, Zd = /*@__PURE__*/ W("$ZodBase64", (e, t) => {
	t.pattern ??= Xd, q.init(e, t), e._zod.check = (n) => {
		Yd(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Qd = /^[A-Za-z0-9_-]*$/;
function $d(e) {
	if (!Qd.test(e)) return !1;
	let t = e.replace(/[-_]/g, (e) => e === "-" ? "+" : "/");
	return Yd(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var ef = /*@__PURE__*/ W("$ZodBase64URL", (e, t) => {
	t.pattern ??= Qd, q.init(e, t), e._zod.check = (n) => {
		$d(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), tf = /*@__PURE__*/ W("$ZodE164", (e, t) => {
	t.pattern ??= zu, q.init(e, t);
});
function nf(e, t = null) {
	try {
		let n = e.split(".");
		if (n.length !== 3) return !1;
		let [r] = n;
		if (!r) return !1;
		let i = JSON.parse(atob(r));
		return !("typ" in i && i?.typ !== "JWT" || !i.alg || t && (!("alg" in i) || i.alg !== t));
	} catch {
		return !1;
	}
}
var rf = /*@__PURE__*/ W("$ZodJWT", (e, t) => {
	q.init(e, t), e._zod.check = (n) => {
		nf(n.value, t.alg) || n.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), af = /*@__PURE__*/ W("$ZodNumber", (e, t) => {
	K.init(e, t), e._zod.pattern = qu, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = Number(n.value);
		} catch {}
		let i = n.value;
		if (typeof i == "number" && !Number.isNaN(i) && Number.isFinite(i)) return n;
		let a = typeof i == "number" ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : String(i) : void 0;
		return n.issues.push({
			expected: "number",
			code: "invalid_type",
			input: i,
			inst: e,
			...a ? { received: a } : {}
		}), n;
	};
}), of = /*@__PURE__*/ W("$ZodNumberFormat", (e, t) => {
	nd.init(e, t), af.init(e, t);
}), sf = /*@__PURE__*/ W("$ZodBoolean", (e, t) => {
	K.init(e, t), e._zod.pattern = Ju, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = !!n.value;
		} catch {}
		let i = n.value;
		return typeof i == "boolean" || n.issues.push({
			expected: "boolean",
			code: "invalid_type",
			input: i,
			inst: e
		}), n;
	};
}), cf = /*@__PURE__*/ W("$ZodUnknown", (e, t) => {
	K.init(e, t), e._zod.parse = (e) => e;
}), lf = /*@__PURE__*/ W("$ZodNever", (e, t) => {
	K.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
		expected: "never",
		code: "invalid_type",
		input: t.value,
		inst: e
	}), t);
});
function uf(e, t) {
	let n = _l(e._zod.def.checks);
	if (!n.length) return;
	let r = Math.min(...n.map((e) => e[0])), i = e._zod.parse;
	e._zod.parse = (n, a) => {
		let o = t(n.value);
		if (o > r && !a?.skipChecks && a?.direction !== "backward") {
			for (let [t, r] of _l(e._zod.def.checks)) if (o > t && r._zod.def.when(n)) {
				let t = n.issues.length;
				return r._zod.check(n), n.issues[t].continue = !1, vl(n.issues, t, e), n;
			}
		}
		return i(n, a);
	};
}
var df = (e) => Array.isArray(e) ? e.length : -1;
function ff(e, t, n) {
	e.issues.length && t.issues.push(...hl(n, e.issues)), t.value[n] = e.value;
}
var pf = /*@__PURE__*/ W("$ZodArray", (e, t) => {
	K.init(e, t);
	let n = Ul.memoizer;
	n?.attach(e), e._zod.parse = (r, i) => {
		let a = r.value;
		if (!Array.isArray(a)) return r.issues.push({
			expected: "array",
			code: "invalid_type",
			input: a,
			inst: e
		}), r;
		r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
		let o = [], s = i?.abortEarly;
		for (let e = 0; e < a.length; e++) {
			let n = a[e], c = t.element._zod.run({
				value: n,
				issues: []
			}, i);
			if (c instanceof Promise) o.push(c.then((t) => ff(t, r, e)));
			else if (ff(c, r, e), s && c.issues.length !== 0 && pl(c)) break;
		}
		return o.length ? Promise.all(o).then(() => r) : r;
	}, uf(e, df);
});
function mf(e, t, n, r, i, a) {
	let o = n in r, s = a === "optional";
	if (o || !s || i !== "optional") {
		if (e.issues.length) {
			if (i !== void 0 && s && !o) return;
			t.issues.push(...hl(n, e.issues));
		}
		!o && i === void 0 ? e.issues.length || t.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [n]
		}) : e.value === void 0 ? (o || i === "defaulted" && !s) && (t.value[n] = void 0) : t.value[n] = e.value;
	}
}
var hf = [];
function gf(e) {
	let t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : hf, i = r.length ? [...t, ...r] : t;
	for (let t of i) if (!e.shape?.[t]?._zod?.traits?.has("$ZodType")) throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
	let a = tl(e.shape);
	return {
		...e,
		allKeys: i,
		symbolKeys: r,
		keySet: new Set(t),
		numKeys: t.length,
		optionalKeys: new Set(a)
	};
}
function _f(e, t, n, r, i, a, o) {
	let s = [], c = i.keySet, l = i.catchall._zod, u = l.def.type, d = l.optin, f = l.optout, p = 0;
	for (let i in t) {
		if (o && n.issues.length !== p) {
			if (pl(n, p)) break;
			p = n.issues.length;
		}
		if (c.has(i)) continue;
		if (i === "__proto__") {
			u === "never" && s.push(i);
			continue;
		}
		if (u === "never") {
			s.push(i);
			continue;
		}
		let a = l.run({
			value: t[i],
			issues: []
		}, r);
		a instanceof Promise ? e.push(a.then((e) => mf(e, n, i, t, d, f))) : mf(a, n, i, t, d, f);
	}
	return s.length && n.issues.push({
		code: "unrecognized_keys",
		keys: s,
		input: t,
		inst: a,
		continue: !0
	}), e.length ? Promise.all(e).then(() => n) : n;
}
var vf = /*@__PURE__*/ W("$ZodObject", (e, t) => {
	K.init(e, t);
	let n = Object.getOwnPropertyDescriptor(t, "shape"), r = n?.get ? n.get.raw : t.shape ?? {};
	if (r) {
		let e = () => {
			let n = { ...r };
			return Object.defineProperty(t, "shape", { value: n }), e.raw = n, n;
		};
		e.raw = r, Object.defineProperty(t, "shape", { get: e });
	}
	let i = Nc(() => gf(t));
	U(e, "propValues", (e) => {
		let t = e.def.shape, n = {};
		for (let e in t) {
			let r = t[e]._zod;
			if (r.values) {
				Object.prototype.hasOwnProperty.call(n, e) || Lc(n, e, /* @__PURE__ */ new Set());
				for (let t of r.values) n[e].add(t);
				r.optin !== void 0 && n[e].add(void 0);
			}
		}
		return n;
	});
	let a = qc, o = t.catchall, s, c = Ul.memoizer;
	c?.attach(e), e._zod.parse = (t, n) => {
		s ??= i.value;
		let r = t.value;
		if (!a(r)) return t.issues.push({
			expected: "object",
			code: "invalid_type",
			input: r,
			inst: e
		}), t;
		t.value = c ? c.alloc(e, t, {}, n) : {};
		let l = [], u = s.shape, d = n?.abortEarly, f = t.issues.length;
		for (let e of s.allKeys) {
			if (d && t.issues.length !== f) {
				if (pl(t, f)) break;
				f = t.issues.length;
			}
			if (e === "__proto__") continue;
			let i = u[e], a = i._zod.optin, o = i._zod.optout, s = i._zod.run({
				value: r[e],
				issues: []
			}, n);
			s instanceof Promise ? l.push(s.then((n) => mf(n, t, e, r, a, o))) : mf(s, t, e, r, a, o);
		}
		return o ? _f(l, r, t, n, i.value, e, d === !0) : l.length ? Promise.all(l).then(() => t) : t;
	};
}), yf = /*@__PURE__*/ W("$ZodObjectJIT", (e, t) => {
	vf.init(e, t);
	let n = e._zod.parse, r = Nc(() => gf(t)), i = Ul.memoizer, a = (t) => {
		let n = r.value, a = n.symbolKeys, o = new md(["payload", "ctx"], {
			shape: t,
			inst: e,
			memo: i,
			syms: a
		}), s = (e) => `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`, c = (e, t) => `
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
		o.write("const input = payload.value;");
		let l = Object.create(null), u = 0;
		for (let e of n.allKeys) l[e] = `key_${u++}`;
		o.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
		for (let e of n.allKeys) {
			if (e === "__proto__") continue;
			let n = l[e], r = typeof e == "symbol" ? `syms[${a.indexOf(e)}]` : Wc(e), i = `${r} in input`, u = t[e], d = u?._zod?.optin, f = d !== void 0, p = u?._zod?.optout === "optional";
			if (o.write(`const ${n} = ${s(r)};`), f && p) {
				let e = d === "optional" ? `${n}_present` : `${n}.value !== undefined || ${n}_present`;
				o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n, r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `);
			} else f ? (o.write(`
        if (${n}.issues.length) {${c(n, r)}
        }
      `), d === "defaulted" ? o.write(`newResult[${r}] = ${n}.value;`) : o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `)) : o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n, r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `);
		}
		return o.write("payload.value = newResult;"), o.write("return payload;"), o.compile();
	}, o, s = qc, c = !Ul.jitless, l = c && Jc.value, u = t.catchall, d;
	e._zod.parse = (i, f) => {
		d ??= r.value;
		let p = i.value;
		return s(p) ? c && l && f?.async === !1 && f.jitless !== !0 ? (o ||= a(t.shape), i = o(i, f), u ? _f([], p, i, f, d, e, f?.abortEarly === !0) : i) : n(i, f) : (i.issues.push({
			expected: "object",
			code: "invalid_type",
			input: p,
			inst: e
		}), i);
	};
});
function bf(e, t, n, r) {
	for (let n of e) if (n.issues.length === 0) return t.value = n.value, t;
	let i = e.filter((e) => !pl(e));
	return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
		code: "invalid_union",
		input: t.value,
		inst: n,
		errors: e.map((e) => e.issues.map((e) => yl(e, r, Wl())))
	}), t);
}
var xf = /*@__PURE__*/ W("$ZodUnion", (e, t) => {
	K.init(e, t), U(e, "optin", (e) => e.def.options.some((e) => e._zod.optin === "defaulted") ? "defaulted" : e.def.options.some((e) => e._zod.optin !== void 0) ? "optional" : void 0), U(e, "optout", (e) => e.def.options.some((e) => e._zod.optout === "optional") ? "optional" : void 0), U(e, "values", (e) => {
		if (e.def.options.every((e) => e._zod.values)) return new Set(e.def.options.flatMap((e) => Array.from(e._zod.values)));
	}), U(e, "pattern", (e) => {
		if (e.def.options.every((e) => e._zod.pattern)) {
			let t = e.def.options.map((e) => e._zod.pattern);
			return RegExp(`^(${t.map((e) => Fc(e.source)).join("|")})$`);
		}
	});
	let n = t.options.length === 1 ? t.options[0]._zod.run : null;
	e._zod.parse = (r, i) => {
		if (n) return n(r, i);
		let a = !1, o = [];
		for (let e of t.options) {
			let t = e._zod.run({
				value: r.value,
				issues: []
			}, i);
			if (t instanceof Promise) o.push(t), a = !0;
			else {
				if (t.issues.length === 0) return t;
				o.push(t);
			}
		}
		return a ? Promise.all(o).then((t) => bf(t, r, e, i)) : bf(o, r, e, i);
	};
}), Sf = /*@__PURE__*/ W("$ZodIntersection", (e, t) => {
	K.init(e, t), e._zod.parse = (e, n) => {
		let r = e.value, i = t.left._zod.run({
			value: r,
			issues: []
		}, n), a = t.right._zod.run({
			value: r,
			issues: []
		}, n);
		return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([t, n]) => wf(e, t, n)) : wf(e, i, a);
	};
});
function Cf(e, t) {
	if (e === t || e instanceof Date && t instanceof Date && +e == +t) return {
		valid: !0,
		data: e
	};
	if (Yc(e) && Yc(t)) {
		let n = Object.keys(t), r = Object.keys(e).filter((e) => n.indexOf(e) !== -1), i = {
			...e,
			...t
		};
		Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
		for (let n of r) {
			if (n === "__proto__") continue;
			let r = Cf(e[n], t[n]);
			if (!r.valid) return {
				valid: !1,
				mergeErrorPath: [n, ...r.mergeErrorPath]
			};
			i[n] = r.data;
		}
		return {
			valid: !0,
			data: i
		};
	}
	if (Array.isArray(e) && Array.isArray(t)) {
		if (e.length !== t.length) return {
			valid: !1,
			mergeErrorPath: []
		};
		let n = [];
		for (let r = 0; r < e.length; r++) {
			let i = e[r], a = t[r], o = Cf(i, a);
			if (!o.valid) return {
				valid: !1,
				mergeErrorPath: [r, ...o.mergeErrorPath]
			};
			n.push(o.data);
		}
		return {
			valid: !0,
			data: n
		};
	}
	return {
		valid: !1,
		mergeErrorPath: []
	};
}
function wf(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i, a = /* @__PURE__ */ new Map(), o = (e, t) => {
		let n;
		if (e.code === "unrecognized_keys" && !e.path?.length) i ??= e, n = e.keys;
		else if (e.code === "invalid_key" && e.origin === "record" && e.path?.length === 1) {
			let t = String(e.path[0]);
			a.has(t) || a.set(t, e), n = [t];
		} else return !1;
		for (let e of n) r.has(e) || r.set(e, {}), r.get(e)[t] = !0;
		return !0;
	};
	for (let n of t.issues) o(n, "l") || e.issues.push(n);
	for (let t of n.issues) o(t, "r") || e.issues.push(t);
	let s = [...r].filter(([, e]) => e.l && e.r).map(([e]) => e);
	if (s.length) {
		let t = i ? s.filter((e) => i.keys.includes(e)) : [];
		t.length && e.issues.push({
			...i,
			keys: t
		});
		for (let n of s) !t.includes(n) && a.has(n) && e.issues.push(a.get(n));
	}
	let c = Cf(t.value, n.value);
	if (!c.valid) {
		if (pl(e)) return e;
		throw Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
	}
	return e.value = c.data, e;
}
var Tf = /*@__PURE__*/ W("$ZodEnum", (e, t) => {
	K.init(e, t);
	let n = kc(t.entries), r = new Set(n);
	e._zod.values = r, U(e, "pattern", (e) => {
		let t = kc(e.def.entries).filter((e) => Zc.has(typeof e));
		return RegExp(t.length ? `^(${t.map((e) => Qc(e.toString())).join("|")})$` : "^[^\\s\\S]$");
	}), e._zod.parse = (t, i) => {
		let a = t.value;
		return r.has(a) || t.issues.push({
			code: "invalid_value",
			values: n,
			input: a,
			inst: e
		}), t;
	};
}), Ef = /*@__PURE__*/ W("$ZodLiteral", (e, t) => {
	K.init(e, t);
	let n = new Set(t.values);
	e._zod.values = n, U(e, "pattern", (e) => {
		let t = e.def.values;
		return RegExp(t.length ? `^(${t.map((e) => typeof e == "string" ? Qc(e) : e ? Qc(e.toString()) : String(e)).join("|")})$` : "^[^\\s\\S]$");
	}), e._zod.parse = (r, i) => {
		let a = r.value;
		return n.has(a) || r.issues.push({
			code: "invalid_value",
			values: t.values,
			input: a,
			inst: e
		}), r;
	};
}), Df = /*@__PURE__*/ W("$ZodTransform", (e, t) => {
	K.init(e, t), e._zod.optin = "optional", Ul.memoizer?.guard(e), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new Hl(e.constructor.name);
		let i = t.transform(n.value, n);
		if (r.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((e) => (n.value = e, n));
		if (i instanceof Promise) throw new Vl();
		return n.value = i, n;
	};
});
function Of(e, t) {
	return e.value = t.issues.length ? void 0 : t.value, e;
}
var kf = /*@__PURE__*/ W("$ZodOptional", (e, t) => {
	K.init(e, t), U(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", U(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? /* @__PURE__ */ new Set([...t, void 0]) : void 0;
	}), U(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${Fc(t.source)})?$`) : void 0;
	}), e._zod.parse = (e, n) => {
		if (e.value === void 0) {
			if (t.innerType._zod.optin !== "defaulted") return e;
			let r = t.innerType._zod.run({
				value: e.value,
				issues: []
			}, n);
			return r instanceof Promise ? r.then((t) => Of(e, t)) : Of(e, r);
		}
		return t.innerType._zod.run(e, n);
	};
}), Af = /*@__PURE__*/ W("$ZodExactOptional", (e, t) => {
	kf.init(e, t), U(e, "values", (e) => e.def.innerType._zod.values), U(e, "pattern", (e) => e.def.innerType._zod.pattern), e._zod.parse = (e, n) => t.innerType._zod.run(e, n);
}), jf = /*@__PURE__*/ W("$ZodNullable", (e, t) => {
	K.init(e, t), U(e, "optin", (e) => e.def.innerType._zod.optin), U(e, "optout", (e) => e.def.innerType._zod.optout), U(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${Fc(t.source)}|null)$`) : void 0;
	}), U(e, "values", (e) => e.def.innerType._zod.values ? /* @__PURE__ */ new Set([...e.def.innerType._zod.values, null]) : void 0), e._zod.parse = (e, n) => e.value === null ? e : t.innerType._zod.run(e, n);
}), Mf = /*@__PURE__*/ W("$ZodDefault", (e, t) => {
	K.init(e, t), e._zod.optin = "defaulted", U(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		if (e.value === void 0) return e.value = t.defaultValue, e;
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => Nf(e, t)) : Nf(r, t);
	};
});
function Nf(e, t) {
	return e.value === void 0 && (e.value = t.defaultValue), e;
}
var Pf = /*@__PURE__*/ W("$ZodPrefault", (e, t) => {
	K.init(e, t), e._zod.optin = "defaulted", U(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => (n.direction === "backward" || e.value === void 0 && (e.value = t.defaultValue), t.innerType._zod.run(e, n));
}), Ff = /*@__PURE__*/ W("$ZodNonOptional", (e, t) => {
	K.init(e, t), U(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? new Set([...t].filter((e) => e !== void 0)) : void 0;
	}), e._zod.parse = (n, r) => {
		let i = t.innerType._zod.run(n, r);
		return i instanceof Promise ? i.then((t) => If(t, e)) : If(i, e);
	};
});
function If(e, t) {
	return !e.issues.length && e.value === void 0 && e.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: e.value,
		inst: t
	}), e;
}
function Lf(e, t, n, r) {
	return t.issues.length ? (e.value = n.catchValue({
		...t,
		value: e.value,
		error: { issues: t.issues.map((e) => yl(e, r, Wl())) },
		input: e.value
	}), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var Rf = /*@__PURE__*/ W("$ZodCatch", (e, t) => {
	K.init(e, t), U(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), U(e, "optout", (e) => e.def.innerType._zod.optout), U(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run({
			value: e.value,
			issues: []
		}, n);
		return r instanceof Promise ? r.then((r) => Lf(e, r, t, n)) : Lf(e, r, t, n);
	};
}), zf = /*@__PURE__*/ W("$ZodPipe", (e, t) => {
	K.init(e, t), U(e, "values", (e) => e.def.in._zod.values), U(e, "optin", (e) => e.def.in._zod.optin), U(e, "optout", (e) => e.def.out._zod.optout), U(e, "propValues", (e) => e.def.in._zod.propValues), e._zod.parse = (e, n) => {
		if (n.direction === "backward") {
			let r = t.out._zod.run(e, n);
			return r instanceof Promise ? r.then((e) => Bf(e, t.in, n)) : Bf(r, t.in, n);
		}
		let r = t.in._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => Bf(e, t.out, n)) : Bf(r, t.out, n);
	};
});
function Bf(e, t, n) {
	return e.issues.some((e) => e.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
		value: e.value,
		issues: e.issues
	}, n);
}
var Vf = /*@__PURE__*/ W("$ZodReadonly", (e, t) => {
	K.init(e, t), U(e, "propValues", (e) => e.def.innerType._zod.propValues), U(e, "values", (e) => e.def.innerType._zod.values), U(e, "optin", (e) => e.def.innerType?._zod?.optin), U(e, "optout", (e) => e.def.innerType?._zod?.optout), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then(Hf) : Hf(r);
	};
});
function Hf(e) {
	return e.memo || (e.value = Object.freeze(e.value)), e;
}
var Uf = /*@__PURE__*/ W("$ZodCustom", (e, t) => {
	G.init(e, t), K.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = (n) => {
		let r = n.value, i = t.fn(r);
		if (i instanceof Promise) return i.then((t) => Wf(t, n, r, e));
		Wf(i, n, r, e);
	};
});
function Wf(e, t, n, r) {
	if (!e) {
		let e = {
			code: "custom",
			input: n,
			inst: r,
			path: [...r._zod.def.path ?? []],
			continue: !r._zod.def.abort
		};
		r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(wl(e));
	}
}
// node_modules/zod/v4/core/memoizer.js
var Gf = class extends Error {
	constructor() {
		super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
	}
}, Kf = "~memo", qf = [];
function Jf(e) {
	return typeof e == "object" && !!e;
}
function Yf(e) {
	return e.map((e) => e.path ? {
		...e,
		path: e.path.slice()
	} : { ...e });
}
var Xf = /*@__PURE__*/ new WeakMap(), Zf = 0, Qf = 1, $f = 2;
function ep(e, t, n) {
	let r = Xf.get(e);
	if (r !== void 0) return r ? $f : Zf;
	if (t.has(e)) return $f;
	t.add(e);
	let i = Zf, a = (e) => {
		if (i !== $f && e?._zod) {
			let r = ep(e, t, n);
			r > i && (i = r);
		}
	}, o = (e, r) => {
		let i = Zf;
		for (let a of Reflect.ownKeys(e)) {
			let o = Object.getOwnPropertyDescriptor(e, a);
			if (r && !o.enumerable) continue;
			let s = o.get ? Qf : o.value?._zod ? ep(o.value, t, n) : Zf;
			s > i && (i = s);
		}
		return i;
	}, s = (e) => {
		e > i && (i = e);
	}, c = e._zod.def;
	switch (c.type) {
		case "object": {
			let e = Rc(c);
			s(e ? o(e, !0) : Qf), a(c.catchall);
			break;
		}
		case "array":
			a(c.element);
			break;
		case "tuple":
			for (let e of c.items) a(e);
			a(c.rest);
			break;
		case "record":
		case "map":
			a(c.keyType), a(c.valueType);
			break;
		case "set":
			a(c.valueType);
			break;
		case "union":
			for (let e of c.options) a(e);
			break;
		case "intersection":
			a(c.left), a(c.right);
			break;
		case "optional":
		case "nullable":
		case "default":
		case "prefault":
		case "catch":
		case "readonly":
		case "nonoptional":
		case "promise":
		case "success":
			a(c.innerType);
			break;
		case "pipe":
			a(c.in), a(c.out);
			break;
		case "function":
			a(c.input), a(c.output);
			break;
		case "lazy": {
			let r = c._cachedInner ?? (n ? e._zod.innerType : void 0);
			s(r ? ep(r, t, !1) : Qf);
			break;
		}
		case "template_literal":
		case "string":
		case "number":
		case "int":
		case "boolean":
		case "bigint":
		case "symbol":
		case "undefined":
		case "null":
		case "void":
		case "never":
		case "any":
		case "unknown":
		case "date":
		case "nan":
		case "enum":
		case "literal":
		case "file":
		case "transform":
		case "custom": break;
		default: for (let e in c) {
			let t = Object.getOwnPropertyDescriptor(c, e);
			if (!t || t.get) continue;
			let n = t.value;
			if (n && typeof n == "object") {
				if (n._zod) a(n);
				else if (Array.isArray(n)) for (let e of n) a(e);
			}
		}
	}
	return t.delete(e), tp(e, i);
}
function tp(e, t) {
	return t !== Qf && Xf.set(e, t === $f), t;
}
function np(e, t) {
	let n = e.buckets.get(t);
	return n || (n = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, n)), n;
}
var rp, ip = [], ap = {
	alloc(e, t, n) {
		let r = rp;
		if (!r) return n;
		rp = void 0;
		let i = {
			value: n,
			issues: null
		};
		return r.set(t.value, i), ip.push(i), n;
	},
	guard(e) {
		var t;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, n = (e, n) => {
				if (n.direction !== "backward" && sp(n, e.value)) throw new Gf();
				return t(e, n);
			};
			e._zod.parse = n, e._zod.run === t && (e._zod.run = n);
		});
	},
	attach(e) {
		var t;
		let n, r = !1, i, a;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, o = (s, c) => {
				if (n === void 0) {
					let i = ep(e, /* @__PURE__ */ new Set(), !1);
					if (i === Zf) return e._zod.parse = t, e._zod.run === o && (e._zod.run = t), t(s, c);
					i === $f || r ? n = !0 : r = !0;
				}
				let l = s.value;
				if (!Jf(l)) return t(s, c);
				let u = c[Kf];
				u || (u = {
					buckets: /* @__PURE__ */ new WeakMap(),
					backEdges: void 0
				}, c[Kf] = u);
				let d;
				i === c ? d = a : (d = np(u, e), i = c, a = d);
				let f = d.get(l);
				if (f) return s.value = f.value, f.issues ? f.issues.length && s.issues.push(...Yf(f.issues)) : (s.memo = !0, u.backEdges ?? (u.backEdges = /* @__PURE__ */ new WeakSet()), u.backEdges.add(f.value)), s;
				rp = d;
				let p = ip.length, m = t(s, c);
				rp = void 0;
				let h = ip.length > p ? ip.pop() : void 0;
				return m instanceof Promise ? m.then((e) => (h && (h.issues = e.issues.length ? Yf(e.issues) : qf), e)) : (h && (h.issues = m.issues.length ? Yf(m.issues) : qf), m);
			};
			e._zod.parse = o, e._zod.run === t && (e._zod.run = o);
		});
	}
};
function op() {
	return ap;
}
function sp(e, t) {
	let n = e[Kf]?.backEdges;
	return n !== void 0 && Jf(t) && n.has(t);
}
// node_modules/zod/v4/locales/en.js
var cp = () => {
	let e = {
		string: {
			unit: "characters",
			verb: "to have"
		},
		file: {
			unit: "bytes",
			verb: "to have"
		},
		array: {
			unit: "items",
			verb: "to have"
		},
		set: {
			unit: "items",
			verb: "to have"
		},
		map: {
			unit: "entries",
			verb: "to have"
		}
	};
	function t(t) {
		return e[t] ?? null;
	}
	let n = {
		regex: "input",
		email: "email address",
		url: "URL",
		emoji: "emoji",
		uuid: "UUID",
		uuidv4: "UUIDv4",
		uuidv6: "UUIDv6",
		nanoid: "nanoid",
		guid: "GUID",
		cuid: "cuid",
		cuid2: "cuid2",
		ulid: "ULID",
		xid: "XID",
		ksuid: "KSUID",
		datetime: "ISO datetime",
		date: "ISO date",
		time: "ISO time",
		duration: "ISO duration",
		ipv4: "IPv4 address",
		ipv6: "IPv6 address",
		mac: "MAC address",
		cidrv4: "IPv4 range",
		cidrv6: "IPv6 range",
		base64: "base64-encoded string",
		base64url: "base64url-encoded string",
		json_string: "JSON string",
		e164: "E.164 number",
		currency_code: "currency code",
		credit_card: "credit card number",
		iban: "IBAN",
		jwt: "JWT",
		template_literal: "input"
	}, r = { nan: "NaN" };
	function i(e, t) {
		return e === "number" && typeof t == "number" && !Number.isFinite(t) ? String(t) : r[e] ?? e;
	}
	return (e) => {
		switch (e.code) {
			case "invalid_type": return `Invalid input: expected ${i(e.expected)}, received ${i(Cl(e.input), e.input)}`;
			case "invalid_value": return e.values.length === 1 ? `Invalid input: expected ${el(e.values[0])}` : `Invalid option: expected one of ${Ac(e.values, "|")}`;
			case "too_big": {
				let n = e.exact ? "exactly " : e.inclusive ? "<=" : "<", r = t(e.origin);
				return r ? `Too big: expected ${e.origin ?? "value"} to have ${n}${e.maximum.toString()} ${r.unit ?? "elements"}` : `Too big: expected ${e.origin ?? "value"} to be ${n}${e.maximum.toString()}`;
			}
			case "too_small": {
				let n = e.exact ? "exactly " : e.inclusive ? ">=" : ">", r = t(e.origin);
				return r ? `Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}` : `Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`;
			}
			case "invalid_format": {
				let t = e;
				return t.format === "starts_with" ? `Invalid string: must start with "${t.prefix}"` : t.format === "ends_with" ? `Invalid string: must end with "${t.suffix}"` : t.format === "includes" ? `Invalid string: must include "${t.includes}"` : t.format === "regex" ? `Invalid string: must match pattern ${t.pattern}` : `Invalid ${n[t.format] ?? e.format}`;
			}
			case "not_multiple_of": return `Invalid number: must be a multiple of ${e.divisor}`;
			case "unrecognized_keys": return `Unrecognized key${e.keys.length > 1 ? "s" : ""}: ${Ac(e.keys, ", ")}`;
			case "invalid_key": return `Invalid key in ${e.origin}`;
			case "invalid_union": return e.options && Array.isArray(e.options) && e.options.length > 0 ? `Invalid discriminator value. Expected ${e.options.map((e) => `'${e}'`).join(" | ")}` : e.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
			case "invalid_element": return `Invalid value in ${e.origin}`;
			default: return "Invalid input";
		}
	};
};
function lp() {
	return { localeError: cp() };
}
// node_modules/zod/v4/core/registries.js
var up, dp = class {
	constructor() {
		this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
	}
	add(e, ...t) {
		let n = t[0];
		return this._map.set(e, n), n && typeof n == "object" && "id" in n && this._idmap.set(n.id, e), this;
	}
	clear() {
		return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
	}
	remove(e) {
		let t = this._map.get(e);
		return t && typeof t == "object" && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this;
	}
	get(e) {
		let t = e._zod.parent;
		if (t) {
			let n = { ...this.get(t) ?? {} };
			delete n.id;
			let r = {
				...n,
				...this._map.get(e)
			};
			return Object.keys(r).length ? r : void 0;
		}
		return this._map.get(e);
	}
	has(e) {
		return this._map.has(e);
	}
};
function fp() {
	return new dp();
}
(up = globalThis).__zod_globalRegistry ?? (up.__zod_globalRegistry = fp());
var pp = globalThis.__zod_globalRegistry;
// node_modules/zod/v4/core/api.js
function mp(e) {
	return e.checks &&= [...e.checks], e;
}
// @__NO_SIDE_EFFECTS__
function hp(e, t) {
	return new e(mp({
		type: "string",
		...H(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function gp(e, t) {
	return new e({
		type: "string",
		format: "email",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function _p(e, t) {
	return new e({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function vp(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function yp(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v4",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function bp(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v6",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function xp(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v7",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Sp(e, t) {
	return new e({
		type: "string",
		format: "url",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Cp(e, t) {
	return new e({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function wp(e, t) {
	return new e({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Tp(e, t) {
	return new e({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ep(e, t) {
	return new e({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Dp(e, t) {
	return new e({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Op(e, t) {
	return new e({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function kp(e, t) {
	return new e({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ap(e, t) {
	return new e({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function jp(e, t) {
	return new e({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Mp(e, t) {
	return new e({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Np(e, t) {
	return new e({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Pp(e, t) {
	return new e({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Fp(e, t) {
	return new e({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ip(e, t) {
	return new e({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Lp(e, t) {
	return new e({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Rp(e, t) {
	return new e({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: !1,
		local: !1,
		precision: null,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function zp(e, t) {
	return new e({
		type: "string",
		format: "date",
		check: "string_format",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Bp(e, t) {
	return new e({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Vp(e, t) {
	return new e({
		type: "string",
		format: "duration",
		check: "string_format",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Hp(e, t) {
	return new e(mp({
		type: "number",
		checks: [],
		...H(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function Up(e, t) {
	return new e({
		type: "number",
		check: "number_format",
		abort: !1,
		format: "safeint",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Wp(e, t) {
	return new e({
		type: "boolean",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Gp(e) {
	return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function Kp(e, t) {
	return new e({
		type: "never",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function qp(e, t) {
	return new $u({
		check: "less_than",
		...H(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function Jp(e, t) {
	return new $u({
		check: "less_than",
		...H(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function Yp(e, t) {
	return new ed({
		check: "greater_than",
		...H(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function Xp(e, t) {
	return new ed({
		check: "greater_than",
		...H(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function Zp(e, t) {
	return new td({
		check: "multiple_of",
		...H(t),
		value: e
	});
}
// @__NO_SIDE_EFFECTS__
function Qp(e, t) {
	return new rd({
		check: "max_length",
		...H(t),
		maximum: e
	});
}
// @__NO_SIDE_EFFECTS__
function $p(e, t) {
	return new id({
		check: "min_length",
		...H(t),
		minimum: e
	});
}
// @__NO_SIDE_EFFECTS__
function em(e, t) {
	return new ad({
		check: "length_equals",
		...H(t),
		length: e
	});
}
// @__NO_SIDE_EFFECTS__
function tm(e, t) {
	return new sd({
		check: "string_format",
		format: "regex",
		...H(t),
		pattern: e
	});
}
// @__NO_SIDE_EFFECTS__
function nm(e) {
	return new cd({
		check: "string_format",
		format: "lowercase",
		...H(e)
	});
}
// @__NO_SIDE_EFFECTS__
function rm(e) {
	return new ld({
		check: "string_format",
		format: "uppercase",
		...H(e)
	});
}
// @__NO_SIDE_EFFECTS__
function im(e, t) {
	return new ud({
		check: "string_format",
		format: "includes",
		...H(t),
		includes: e
	});
}
// @__NO_SIDE_EFFECTS__
function am(e, t) {
	return new dd({
		check: "string_format",
		format: "starts_with",
		...H(t),
		prefix: e
	});
}
// @__NO_SIDE_EFFECTS__
function om(e, t) {
	return new fd({
		check: "string_format",
		format: "ends_with",
		...H(t),
		suffix: e
	});
}
// @__NO_SIDE_EFFECTS__
function sm(e) {
	return new pd({
		check: "overwrite",
		tx: e
	});
}
// @__NO_SIDE_EFFECTS__
function cm(e) {
	return /* @__PURE__ */ sm((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function lm() {
	return /* @__PURE__ */ sm((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function um() {
	return /* @__PURE__ */ sm((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function dm() {
	return /* @__PURE__ */ sm((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function fm() {
	return /* @__PURE__ */ sm((e) => Gc(e));
}
// @__NO_SIDE_EFFECTS__
function pm(e, t, n) {
	return new e({
		type: "array",
		element: t,
		...H(n)
	});
}
// @__NO_SIDE_EFFECTS__
function mm(e, t, n) {
	return new e({
		type: "custom",
		check: "custom",
		fn: t,
		...H(n)
	});
}
// @__NO_SIDE_EFFECTS__
function hm(e, t) {
	let n = /* @__PURE__ */ gm((t) => (t.addIssue = (e) => {
		if (typeof e == "string") t.issues.push(wl(e, t.value, n._zod.def));
		else {
			let r = e;
			r.fatal && (r.continue = !1), r.code ??= "custom", "input" in r || (r.input = t.value), r.inst ??= n, r.continue ??= !n._zod.def.abort, t.issues.push(wl(r));
		}
	}, e(t.value, t)), t);
	return n;
}
// @__NO_SIDE_EFFECTS__
function gm(e, t) {
	let n = new G({
		check: "custom",
		...H(t)
	});
	return n._zod.check = e, n;
}
// node_modules/zod/v4/core/to-json-schema.js
function _m(e, ...t) {
	for (let n of t) for (let t of Reflect.ownKeys(n)) Object.prototype.propertyIsEnumerable.call(n, t) && Lc(e, t, n[t]);
	return e;
}
function vm(e) {
	let t = e?.target ?? "draft-2020-12";
	return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
		processors: e.processors ?? {},
		metadataRegistry: e?.metadata ?? pp,
		target: t,
		unrepresentable: e?.unrepresentable ?? "throw",
		override: e?.override ?? (() => {}),
		io: e?.io ?? "output",
		counter: 0,
		seen: /* @__PURE__ */ new Map(),
		sharedDefsExtractedFor: void 0,
		sharedEmitDoneFor: void 0,
		cycles: e?.cycles ?? "ref",
		reused: e?.reused ?? "inline",
		intersections: [],
		deferred: [],
		external: e?.external ?? void 0
	};
}
function ym(e, t, n, r, i) {
	let a = typeof t.unrepresentable == "function" ? t.unrepresentable({
		zodSchema: e,
		path: r.path,
		message: i
	}) : t.unrepresentable;
	if (a === "any") return !1;
	if (a === void 0 || a === "throw") throw Error(i);
	return Object.assign(n, a), !0;
}
function J(e, t, n = {
	path: [],
	schemaPath: []
}) {
	var r;
	let i = e._zod.def, a = t.seen.get(e);
	if (a) return a.count++, n.schemaPath.includes(e) && (a.cycle = n.path), a.schema;
	let o = {
		schema: {},
		count: 1,
		cycle: void 0,
		path: n.path
	};
	t.seen.set(e, o), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
	let s = e._zod.toJSONSchema?.();
	if (s) o.schema = s;
	else {
		let r = {
			...n,
			schemaPath: [...n.schemaPath, e],
			path: n.path
		};
		if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
		else {
			let n = o.schema, a = t.processors[i.type];
			if (!a) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
			a(e, t, n, r);
		}
		let a = e._zod.parent;
		a && (o.ref ||= a, J(a, t, r), t.seen.get(a).isParent = !0);
	}
	let c = t.metadataRegistry.get(e);
	return c && _m(o.schema, c), t.io === "input" && Y(e) && (delete o.schema.examples, delete o.schema.default), t.io === "input" && "_prefault" in o.schema && ((r = o.schema).default ?? (r.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema;
}
function bm(e) {
	return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function xm(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	if (e.external && e.sharedDefsExtractedFor === e.external) return;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.seen.entries()) {
		let n = e.metadataRegistry.get(t[0])?.id;
		if (n) {
			let e = r.get(n);
			if (e && e !== t[0]) throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
			r.set(n, t[0]);
		}
	}
	let i = (t) => {
		let r = e.target === "draft-2020-12" ? "$defs" : "definitions";
		if (e.external) {
			let n = e.external.registry.get(t[0])?.id, i = e.external.uri ?? ((e) => e);
			if (n) return { ref: i(n) };
			let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
			return t[1].defId = a, {
				defId: a,
				ref: `${i("__shared")}#/${r}/${bm(a)}`
			};
		}
		let i = `#/${r}/`;
		if (t[1] === n && !t[1].schema.id) return { ref: "#" };
		let a = t[1].schema.id ?? `__schema${e.counter++}`;
		return {
			defId: a,
			ref: i + bm(a)
		};
	}, a = (e) => {
		if (e[1].schema.$ref) return;
		let t = e[1], { ref: n, defId: r } = i(e);
		t.def = { ...t.schema }, r && (t.defId = r);
		let a = t.schema;
		for (let e in a) delete a[e];
		a.$ref = n;
	};
	if (e.cycles === "throw") for (let t of e.seen.entries()) {
		let e = t[1];
		if (e.cycle) throw Error(`Cycle detected: #/${e.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
	}
	for (let n of e.seen.entries()) {
		let r = n[1];
		if (t === n[0]) a(n);
		else {
			if (e.external) {
				let r = e.external.registry.get(n[0])?.id;
				if (t !== n[0] && r) {
					a(n);
					continue;
				}
			}
			(e.metadataRegistry.get(n[0])?.id || r.cycle || r.count > 1 && e.reused === "ref") && a(n);
		}
	}
	e.external && (e.sharedDefsExtractedFor = e.external);
}
function Sm(e) {
	let t = e.anyOf;
	if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
	let n = [];
	for (let e of t) {
		if (!e || typeof e != "object") return;
		Sm(e);
		let t = Object.keys(e);
		if (t.length !== 1 || t[0] !== "type") return;
		let r = e.type;
		for (let e of Array.isArray(r) ? r : [r]) {
			if (typeof e != "string") return;
			n.includes(e) || n.push(e);
		}
	}
	delete e.anyOf, e.type = n.length === 1 ? n[0] : n;
}
var Cm = /* @__PURE__ */ new Set([
	"type",
	"properties",
	"required",
	"additionalProperties"
]), wm = ["oneOf", "anyOf"];
function Tm(e) {
	let t = e.additionalProperties;
	return t === void 0 || t === !1 || typeof t != "object" || !t ? null : Object.keys(t).length ? t : null;
}
function Em(e) {
	let t = [];
	for (let n of e) {
		if (typeof n != "object" || n.type !== "object") return null;
		for (let e in n) if (!Cm.has(e)) return null;
		t.push(n);
	}
	let n = {}, r = /* @__PURE__ */ new Set();
	for (let e of t) {
		for (let r in e.properties) {
			if (Object.prototype.hasOwnProperty.call(n, r)) continue;
			let e = [];
			for (let n of t) {
				let t = n.properties?.[r] ?? Tm(n);
				t != null && (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
			}
			Lc(n, r, e.length === 1 ? e[0] : Em(e) ?? { allOf: e });
		}
		for (let t of e.required ?? []) r.add(t);
	}
	let i = {
		type: "object",
		properties: n
	};
	if (r.size && (i.required = [...r]), t.every((e) => e.additionalProperties === !1)) i.additionalProperties = !1;
	else {
		let e = [];
		for (let n of t) {
			let t = Tm(n);
			t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
		}
		e.length === 1 ? i.additionalProperties = e[0] : e.length > 1 && (i.additionalProperties = { allOf: e });
	}
	return i;
}
function Dm(e) {
	let t = e.allOf;
	if (!Array.isArray(t) || t.length < 2) return;
	for (let t of Cm) if (t in e) return;
	let n = t.filter((e) => wm.some((t) => Array.isArray(e[t]))), r = null;
	if (!n.length) r = Em(t);
	else {
		let e = n[0], i = wm.find((t) => Array.isArray(e[t]));
		if (Object.keys(e).length !== 1) return;
		let a = t.filter((t) => t !== e), o = e[i].map((e) => Em([...a, e]));
		if (o.some((e) => !e)) return;
		r = { [i]: o };
	}
	r && (delete e.allOf, _m(e, r));
}
function Om(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	let r = (t) => {
		let n = e.seen.get(t);
		if (n.ref === null) return;
		let i = n.def ?? n.schema, a = { ...i }, o = n.ref;
		if (n.ref = null, o) {
			r(o);
			let n = e.seen.get(o), s = n.schema;
			if (s.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (i.allOf = i.allOf ?? [], i.allOf.push(s)) : _m(i, s), _m(i, a), t._zod.parent === o) for (let e in i) e !== "$ref" && e !== "allOf" && (e in a || delete i[e]);
			if (s.$ref && n.def) for (let e in i) e !== "$ref" && e !== "allOf" && e in n.def && JSON.stringify(i[e]) === JSON.stringify(n.def[e]) && delete i[e];
		}
		let s = t._zod.parent;
		if (s && s !== o) {
			r(s);
			let t = e.seen.get(s);
			if (t?.schema.$ref && (i.$ref = t.schema.$ref, t.def)) for (let e in i) e !== "$ref" && e !== "allOf" && e in t.def && JSON.stringify(i[e]) === JSON.stringify(t.def[e]) && delete i[e];
		}
		e.override({
			zodSchema: t,
			jsonSchema: i,
			path: n.path ?? []
		});
	};
	if (!e.external || e.sharedEmitDoneFor !== e.external) {
		for (let t of [...e.seen.entries()].reverse()) r(t[0]);
		if (e.target !== "openapi-3.0") for (let t of e.seen.entries()) Sm(t[1].def ?? t[1].schema);
		for (let t of e.deferred) t();
		if (e.intersections.length) {
			let t = /* @__PURE__ */ new Map();
			for (let n of e.seen.values()) for (let e of [n.schema, n.def]) {
				let n = e?.allOf;
				if (!Array.isArray(n)) continue;
				let r = t.get(n);
				r ? r.push(e) : t.set(n, [e]);
			}
			for (let n of e.intersections) for (let e of t.get(n) ?? []) Dm(e);
		}
	}
	let i = {};
	if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
		let n = e.external.registry.get(t)?.id;
		if (!n) throw Error("Schema is missing an `id` property");
		i.$id = e.external.uri(n);
	}
	_m(i, n.defId ? n.schema : n.def ?? n.schema);
	let a = e.metadataRegistry.get(t)?.id;
	a !== void 0 && i.id === a && delete i.id;
	let o = e.external?.defs ?? {};
	if (!e.external || e.sharedEmitDoneFor !== e.external) for (let t of e.seen.entries()) {
		let e = t[1];
		e.def && e.defId && (e.def.id === e.defId && delete e.def.id, Lc(o, e.defId, e.def));
	}
	e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(o).length > 0 && (e.target === "draft-2020-12" ? i.$defs = o : i.definitions = o);
	try {
		let n = JSON.parse(JSON.stringify(i));
		return Object.defineProperty(n, "~standard", {
			value: {
				...t["~standard"],
				jsonSchema: {
					input: Am(t, "input", e.processors),
					output: Am(t, "output", e.processors)
				}
			},
			enumerable: !1,
			writable: !1
		}), n;
	} catch {
		throw Error("Error converting schema to JSON.");
	}
}
function Y(e, t) {
	let n = t ?? { seen: /* @__PURE__ */ new Set() };
	if (n.seen.has(e)) return !1;
	n.seen.add(e);
	let r = e._zod.def;
	if (r.type === "transform") return !0;
	if (r.type === "array") return Y(r.element, n);
	if (r.type === "set") return Y(r.valueType, n);
	if (r.type === "lazy") return Y(r.getter(), n);
	if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault" || r.type === "catch") return Y(r.innerType, n);
	if (r.type === "intersection") return Y(r.left, n) || Y(r.right, n);
	if (r.type === "record" || r.type === "map") return Y(r.keyType, n) || Y(r.valueType, n);
	if (r.type === "pipe") return e._zod.traits.has("$ZodCodec") ? !0 : Y(r.in, n) || Y(r.out, n);
	if (r.type === "object") {
		for (let e in r.shape) if (Y(r.shape[e], n)) return !0;
		return !1;
	}
	if (r.type === "union") {
		for (let e of r.options) if (Y(e, n)) return !0;
		return !1;
	}
	if (r.type === "tuple") {
		for (let e of r.items) if (Y(e, n)) return !0;
		return !!(r.rest && Y(r.rest, n));
	}
	return !1;
}
var km = (e, t = {}) => (n) => {
	let r = vm({
		...n,
		processors: t
	});
	return J(e, r), xm(r, e), Om(r, e);
}, Am = (e, t, n = {}) => (r) => {
	let { libraryOptions: i, target: a } = r ?? {}, o = vm({
		...i ?? {},
		target: a,
		io: t,
		processors: n
	});
	return J(e, o), xm(o, e), Om(o, e);
}, jm = (e, t, n) => {
	(e[t] === void 0 || n > e[t]) && (e[t] = n);
}, Mm = (e, t, n) => {
	(e[t] === void 0 || n < e[t]) && (e[t] = n);
}, Nm = (e, t) => {
	jm(e, "minimum", t), Mm(e, "maximum", t);
}, Pm = (e, t) => {
	e.multipleOf ??= [], e.multipleOf.includes(t) || e.multipleOf.push(t);
}, Fm = (e, t) => {
	e.patterns ??= /* @__PURE__ */ new Set(), e.patterns.add(t);
}, Im = (e, t) => {
	e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t];
}, Lm = (e, t) => {
	e.format = t, t.includes("int") && (e.isInt = !0);
}, Rm = (e, t) => jm(e, "minimum", t.minimum), zm = (e, t) => Mm(e, "maximum", t.maximum), Bm = (e) => (t, n) => {
	Lm(t, n.format);
	let [r, i] = e[n.format];
	jm(t, "minimum", r), Mm(t, "maximum", i);
}, Vm = {
	greater_than: (e, t) => jm(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
	less_than: (e, t) => Mm(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
	multiple_of: (e, t) => Pm(e, t.value),
	number_format: Bm(nl),
	bigint_format: Bm(rl),
	min_length: Rm,
	max_length: zm,
	length_equals: (e, t) => Nm(e, t.length),
	min_size: Rm,
	max_size: zm,
	size_equals: (e, t) => Nm(e, t.size),
	string_format: (e, t) => {
		Lm(e, t.format), t.pattern && Fm(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
	},
	mime_type: (e, t) => Im(e, t.mime)
};
function Hm(e) {
	let t = {}, n = e._zod.def, r = e._zod.traits.has("$ZodCheck") ? [e, ...n.checks ?? []] : n.checks ?? [];
	for (let e of r) Vm[e._zod.def.check]?.(t, e._zod.def);
	let i = e._zod.bag;
	i.minimum !== void 0 && jm(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && jm(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && Mm(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && Mm(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && Pm(t, i.multipleOf), i.format !== void 0 && (t.format ??= i.format, i.format.includes("int") && (t.isInt = !0)), i.mime && Im(t, i.mime);
	for (let e of i.patterns ?? []) Fm(t, e);
	return t;
}
var Um = {
	guid: "uuid",
	url: "uri",
	datetime: "date-time",
	json_string: "json-string",
	regex: ""
}, Wm = /* @__PURE__ */ new Map([[Xd, Iu], [Qd, Lu]]), Gm = (e) => Wm.get(e) ?? e, Km = (e, t, n, r) => {
	let i = n;
	i.type = "string";
	let { minimum: a, maximum: o, format: s, patterns: c, contentEncoding: l, laxFormat: u } = Hm(e);
	if (typeof a == "number" && (i.minLength = a), typeof o == "number" && (i.maxLength = o), s && (i.format = Um[s] ?? s, i.format === "" && delete i.format, (s === "time" || u) && delete i.format), l && (i.contentEncoding = l), c && c.size > 0) {
		let e = [...c].map(Gm);
		e.length === 1 ? i.pattern = e[0].source : e.length > 1 && (i.allOf = [...e.map((e) => ({
			...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
			pattern: e.source
		}))]);
	}
}, qm = (e, t, n, r) => {
	let i = n, { minimum: a, maximum: o, multipleOf: s, exclusiveMaximum: c, exclusiveMinimum: l, isInt: u } = Hm(e);
	i.type = u ? "integer" : "number";
	let d = typeof l == "number" && l >= (a ?? -Infinity), f = typeof c == "number" && c <= (o ?? Infinity), p = t.target === "draft-04" || t.target === "openapi-3.0";
	if (d ? p ? (i.minimum = l, i.exclusiveMinimum = !0) : i.exclusiveMinimum = l : typeof a == "number" && (i.minimum = a), f ? p ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof o == "number" && (i.maximum = o), s) {
		let n = /* @__PURE__ */ new Set();
		for (let a of s) Number.isFinite(a) && a !== 0 ? n.add(Math.abs(a)) : ym(e, t, i, r, `A multipleOf divisor of ${a} cannot be represented in JSON Schema`);
		let [a, ...o] = n;
		a !== void 0 && (i.multipleOf = a), o.length && (i.allOf = [...i.allOf ?? [], ...o.map((e) => ({ multipleOf: e }))]);
	}
}, Jm = (e, t, n, r) => {
	n.type = "boolean";
}, Ym = (e, t, n, r) => {
	n.not = {};
}, Xm = (e, t, n, r) => {
	let i = e._zod.def, a = kc(i.entries);
	a.length === 0 ? n.not = {} : (a.every((e) => typeof e == "number") && (n.type = "number"), a.every((e) => typeof e == "string") && (n.type = "string"), n.enum = a);
}, Zm = (e, t, n, r) => {
	let i = e._zod.def;
	if (i.values.length === 0) {
		n.not = {};
		return;
	}
	let a = [];
	for (let o of i.values) if (o === void 0) {
		if (ym(e, t, n, r, "Literal `undefined` cannot be represented in JSON Schema")) return;
	} else if (typeof o == "bigint") {
		if (ym(e, t, n, r, "BigInt literals cannot be represented in JSON Schema")) return;
		a.push(Number(o));
	} else a.push(o);
	if (a.length !== 0) {
		if (a.length === 1) {
			let e = a[0];
			n.type = e === null ? "null" : typeof e, t.target === "draft-04" || t.target === "openapi-3.0" ? n.enum = [e] : n.const = e;
		} else a.every((e) => typeof e == "number") && (n.type = "number"), a.every((e) => typeof e == "string") && (n.type = "string"), a.every((e) => typeof e == "boolean") && (n.type = "boolean"), a.every((e) => e === null) && (n.type = "null"), n.enum = a;
	}
}, Qm = (e, t, n, r) => {
	ym(e, t, n, r, "Custom types cannot be represented in JSON Schema");
}, $m = (e, t, n, r) => {
	ym(e, t, n, r, "Transforms cannot be represented in JSON Schema");
}, eh = (e, t, n, r) => {
	let i = n, a = e._zod.def, { minimum: o, maximum: s } = Hm(e);
	typeof o == "number" && (i.minItems = o), typeof s == "number" && (i.maxItems = s), i.type = "array", i.items = J(a.element, t, {
		...r,
		path: [...r.path, "items"]
	});
};
function th(e) {
	let t = e._zod.def;
	return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? th(t.out) : t.type === "catch" ? th(t.innerType) : e._zod.optin;
}
var nh = (e, t, n, r) => {
	let i = n, a = e._zod.def, o = a.shape;
	if (Object.getOwnPropertySymbols(o).length && ym(e, t, i, r, "Symbol keys cannot be represented in JSON Schema")) return;
	i.type = "object", i.properties = {};
	for (let e in o) Lc(i.properties, e, J(o[e], t, {
		...r,
		path: [
			...r.path,
			"properties",
			e
		]
	}));
	let s = [];
	for (let e of Object.keys(o)) {
		let n = a.shape[e];
		(t.io === "input" ? th(n) === void 0 : n._zod.optout === void 0) && s.push(e);
	}
	s.length > 0 && (i.required = s), a.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : a.catchall ? a.catchall && (i.additionalProperties = J(a.catchall, t, {
		...r,
		path: [...r.path, "additionalProperties"]
	})) : t.io === "output" && (i.additionalProperties = !1);
}, rh = (e, t, n, r) => {
	let i = e._zod.def, a = i.inclusive === !1, o = i.options.map((e, n) => J(e, t, {
		...r,
		path: [
			...r.path,
			a ? "oneOf" : "anyOf",
			n
		]
	}));
	a ? n.oneOf = o : n.anyOf = o;
}, ih = (e, t, n, r) => {
	let i = e._zod.def, a = J(i.left, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			0
		]
	}), o = J(i.right, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			1
		]
	}), s = (e) => "allOf" in e && Object.keys(e).length === 1, c = [...s(a) ? a.allOf : [a], ...s(o) ? o.allOf : [o]];
	n.allOf = c, t.intersections.push(c);
}, ah = (e, t, n, r) => {
	let i = e._zod.def, a = J(i.innerType, t, r), o = t.seen.get(e);
	t.target === "openapi-3.0" ? (o.ref = i.innerType, n.nullable = !0) : n.anyOf = [a, { type: "null" }];
}, oh = (e, t, n, r) => {
	let i = e._zod.def;
	J(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, sh = Symbol();
function ch(e, t, n, r, i) {
	let a = !1, o = JSON.stringify(e, (e, t) => typeof t == "bigint" ? (a = !0, null) : t);
	return a ? (ym(t, n, r, i, "BigInt defaults cannot be represented in JSON Schema"), sh) : JSON.parse(o);
}
var lh = (e, t, n, r) => {
	let i = e._zod.def;
	J(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o = ch(i.defaultValue, e, t, n, r);
	o !== sh && (n.default = o);
}, uh = (e, t, n, r) => {
	let i = e._zod.def;
	J(i.innerType, t, r);
	let a = t.seen.get(e);
	if (a.ref = i.innerType, t.io !== "input") return;
	let o = ch(i.defaultValue, e, t, n, r);
	o !== sh && (n._prefault = o);
}, dh = (e, t, n, r) => {
	let i = e._zod.def;
	J(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o;
	try {
		o = i.catchValue(void 0);
	} catch {
		ym(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
		return;
	}
	n.default = o;
}, fh = (e, t, n, r) => {
	let i = e._zod.def, a = i.in._zod.traits.has("$ZodTransform"), o = t.io === "input" ? a ? i.out : i.in : i.out;
	J(o, t, r);
	let s = t.seen.get(e);
	s.ref = o;
}, ph = (e, t, n, r) => {
	let i = e._zod.def;
	J(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType, n.readOnly = !0;
}, mh = (e, t, n, r) => {
	let i = e._zod.def;
	J(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, hh = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function gh(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = n(this);
			return Object.defineProperty(this, t, {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, t, {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	});
}
var _h = /*@__PURE__*/ W("ZodError", (e, t) => {
	Xl.init(e, t), e.name = "ZodError";
	let n = Object.getPrototypeOf(e);
	hh.has(n) || (hh.add(n), gh(n, "format", (e) => (t) => $l(e, t)), gh(n, "flatten", (e) => (t) => Ql(e, t)), gh(n, "addIssue", (e) => (t) => {
		e.issues.push(t), e.message = JSON.stringify(e.issues, jc, 2);
	}), gh(n, "addIssues", (e) => (t) => {
		e.issues.push(...t), e.message = JSON.stringify(e.issues, jc, 2);
	}), Object.defineProperty(n, "isEmpty", {
		configurable: !0,
		enumerable: !1,
		get() {
			return this.issues.length === 0;
		}
	}));
}, void 0, { Parent: Error }), vh = /* @__PURE__ */ tu(_h), yh = /* @__PURE__ */ nu(_h), bh = /* @__PURE__ */ ru(_h), xh = /* @__PURE__ */ au(_h), Sh = /* @__PURE__ */ du(_h), Ch = /* @__PURE__ */ fu(_h), wh = /* @__PURE__ */ pu(_h), Th = /* @__PURE__ */ mu(_h), Eh = /* @__PURE__ */ hu(_h), Dh = /* @__PURE__ */ gu(_h), Oh = /* @__PURE__ */ _u(_h), kh = /* @__PURE__ */ vu(_h);
// node_modules/zod/v4/classic/schemas.js
function Ah() {
	Ul.localeError || Wl(lp());
}
function jh() {
	Ul.memoizer || Wl({ memoizer: op() });
}
var X = /*@__PURE__*/ W("ZodType", (e, t) => (Ah(), K.init(e, t), e.def = t, e.type = t.type, e), {
	check(...e) {
		let t = this.def;
		return this.clone(V(t, { checks: [...t.checks ?? [], ...e.map((e) => typeof e == "function" ? { _zod: {
			check: e,
			def: { check: "custom" },
			onattach: []
		} } : e)] }), { parent: !0 });
	},
	with(...e) {
		return this.check(...e);
	},
	clone(e, t) {
		return $c(this, e, t);
	},
	brand() {
		return this;
	},
	register(e, t) {
		return e.add(this, t), this;
	},
	refine(e, t) {
		return this.check(Kg(e, t));
	},
	superRefine(e, t) {
		return this.check(qg(e, t));
	},
	overwrite(e) {
		return this.check(/* @__PURE__ */ sm(e));
	},
	optional() {
		return Og(this);
	},
	exactOptional() {
		return Ag(this);
	},
	nullable() {
		return Mg(this);
	},
	nullish() {
		return Og(Mg(this));
	},
	nonoptional(e) {
		return Rg(this, e);
	},
	array() {
		return hg(this);
	},
	or(e) {
		return vg([this, e]);
	},
	and(e) {
		return bg(this, e);
	},
	transform(e) {
		return Hg(this, Eg(e));
	},
	default(e) {
		return Pg(this, e);
	},
	prefault(e) {
		return Ig(this, e);
	},
	catch(e) {
		return Bg(this, e);
	},
	pipe(e) {
		return Hg(this, e);
	},
	readonly() {
		return Wg(this);
	},
	describe(e) {
		let t = this.clone();
		return pp.add(t, { description: e }), t;
	},
	meta(...e) {
		if (e.length === 0) return pp.get(this);
		let t = this.clone();
		return pp.add(t, e[0]), t;
	},
	isOptional() {
		return this.safeParse(void 0).success;
	},
	isNullable() {
		return this.safeParse(null).success;
	},
	apply(e, ...t) {
		return t.length === 0 ? e(this) : e(this, ...t);
	},
	get "~standard"() {
		return Dl(this, "~standard", {
			...vd(this),
			jsonSchema: {
				input: Am(this, "input"),
				output: Am(this, "output")
			}
		});
	},
	set "~standard"(e) {
		El(this, "~standard", e);
	},
	parse: function e(t, n) {
		return vh(this, t, n, { callee: e });
	},
	parseAsync: async function e(t, n) {
		return await yh(this, t, n, { callee: e });
	},
	safeParse(e, t) {
		return bh(this, e, t);
	},
	async safeParseAsync(e, t) {
		return xh(this, e, t);
	},
	get spa() {
		return this?.safeParseAsync;
	},
	set spa(e) {
		El(this, "spa", e);
	},
	validate(e, t) {
		return cu(this, e, t);
	},
	validateAsync(e, t) {
		return uu(this, e, t);
	},
	encode: function e(t, n) {
		return Sh(this, t, n, { callee: e });
	},
	decode: function e(t, n) {
		return Ch(this, t, n, { callee: e });
	},
	encodeAsync: async function e(t, n) {
		return await wh(this, t, n, { callee: e });
	},
	decodeAsync: async function e(t, n) {
		return await Th(this, t, n, { callee: e });
	},
	safeEncode(e, t) {
		return Eh(this, e, t);
	},
	safeDecode(e, t) {
		return Dh(this, e, t);
	},
	async safeEncodeAsync(e, t) {
		return Oh(this, e, t);
	},
	async safeDecodeAsync(e, t) {
		return kh(this, e, t);
	},
	toJSONSchema(e) {
		return km(this, {})(e);
	},
	get description() {
		return pp.get(this)?.description;
	},
	get _def() {
		return this._zod.def;
	}
}), Mh = /*@__PURE__*/ W("_ZodString", (e, t) => {
	yd.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => Km(e, t, n, r);
}, /*@__PURE__*/ Ol({
	format: (e) => Hm(e).format ?? null,
	minLength: (e) => Hm(e).minimum ?? null,
	maxLength: (e) => Hm(e).maximum ?? null
}, {
	regex(...e) {
		return this.check(/* @__PURE__ */ tm(...e));
	},
	includes(...e) {
		return this.check(/* @__PURE__ */ im(...e));
	},
	startsWith(...e) {
		return this.check(/* @__PURE__ */ am(...e));
	},
	endsWith(...e) {
		return this.check(/* @__PURE__ */ om(...e));
	},
	min(...e) {
		return this.check(/* @__PURE__ */ $p(...e));
	},
	max(...e) {
		return this.check(/* @__PURE__ */ Qp(...e));
	},
	length(...e) {
		return this.check(/* @__PURE__ */ em(...e));
	},
	nonempty(...e) {
		return this.check(/* @__PURE__ */ $p(1, ...e));
	},
	lowercase(e) {
		return this.check(/* @__PURE__ */ nm(e));
	},
	uppercase(e) {
		return this.check(/* @__PURE__ */ rm(e));
	},
	trim() {
		return this.check(/* @__PURE__ */ lm());
	},
	normalize(...e) {
		return this.check(/* @__PURE__ */ cm(...e));
	},
	toLowerCase() {
		return this.check(/* @__PURE__ */ um());
	},
	toUpperCase() {
		return this.check(/* @__PURE__ */ dm());
	},
	slugify() {
		return this.check(/* @__PURE__ */ fm());
	}
})), Nh = /*@__PURE__*/ W("ZodString", (e, t) => {
	yd.init(e, t), Mh.init(e, t);
}, {
	email(e) {
		return this.check(/* @__PURE__ */ gp(zh, e));
	},
	url(e) {
		return this.check(/* @__PURE__ */ Sp(Hh, e));
	},
	jwt(e) {
		return this.check(/* @__PURE__ */ Lp(rg, e));
	},
	emoji(e) {
		return this.check(/* @__PURE__ */ Cp(Uh, e));
	},
	guid(e) {
		return this.check(/* @__PURE__ */ _p(Bh, e));
	},
	uuid(e) {
		return this.check(/* @__PURE__ */ vp(Vh, e));
	},
	uuidv4(e) {
		return this.check(/* @__PURE__ */ yp(Vh, e));
	},
	uuidv6(e) {
		return this.check(/* @__PURE__ */ bp(Vh, e));
	},
	uuidv7(e) {
		return this.check(/* @__PURE__ */ xp(Vh, e));
	},
	nanoid(e) {
		return this.check(/* @__PURE__ */ wp(Wh, e));
	},
	cuid(e) {
		return this.check(/* @__PURE__ */ Tp(Gh, e));
	},
	cuid2(e) {
		return this.check(/* @__PURE__ */ Ep(Kh, e));
	},
	ulid(e) {
		return this.check(/* @__PURE__ */ Dp(qh, e));
	},
	base64(e) {
		return this.check(/* @__PURE__ */ Pp(eg, e));
	},
	base64url(e) {
		return this.check(/* @__PURE__ */ Fp(tg, e));
	},
	xid(e) {
		return this.check(/* @__PURE__ */ Op(Jh, e));
	},
	ksuid(e) {
		return this.check(/* @__PURE__ */ kp(Yh, e));
	},
	ipv4(e) {
		return this.check(/* @__PURE__ */ Ap(Xh, e));
	},
	ipv6(e) {
		return this.check(/* @__PURE__ */ jp(Zh, e));
	},
	cidrv4(e) {
		return this.check(/* @__PURE__ */ Mp(Qh, e));
	},
	cidrv6(e) {
		return this.check(/* @__PURE__ */ Np($h, e));
	},
	e164(e) {
		return this.check(/* @__PURE__ */ Ip(ng, e));
	},
	datetime(e) {
		return this.check(/* @__PURE__ */ Rp(Fh, e));
	},
	date(e) {
		return this.check(/* @__PURE__ */ zp(Ih, e));
	},
	time(e) {
		return this.check(/* @__PURE__ */ Bp(Lh, e));
	},
	duration(e) {
		return this.check(/* @__PURE__ */ Vp(Rh, e));
	}
});
function Ph(e) {
	return /* @__PURE__ */ hp(Nh, e);
}
var Z = /*@__PURE__*/ W("ZodStringFormat", (e, t) => {
	q.init(e, t), Mh.init(e, t);
}), Fh = /*@__PURE__*/ W("ZodISODateTime", (e, t) => {
	Rd.init(e, t), Z.init(e, t);
}), Ih = /*@__PURE__*/ W("ZodISODate", (e, t) => {
	zd.init(e, t), Z.init(e, t);
}), Lh = /*@__PURE__*/ W("ZodISOTime", (e, t) => {
	Bd.init(e, t), Z.init(e, t);
}), Rh = /*@__PURE__*/ W("ZodISODuration", (e, t) => {
	Vd.init(e, t), Z.init(e, t);
}), zh = /*@__PURE__*/ W("ZodEmail", (e, t) => {
	Sd.init(e, t), Z.init(e, t);
}), Bh = /*@__PURE__*/ W("ZodGUID", (e, t) => {
	bd.init(e, t), Z.init(e, t);
}), Vh = /*@__PURE__*/ W("ZodUUID", (e, t) => {
	xd.init(e, t), Z.init(e, t);
}), Hh = /*@__PURE__*/ W("ZodURL", (e, t) => {
	Ad.init(e, t), Z.init(e, t);
}), Uh = /*@__PURE__*/ W("ZodEmoji", (e, t) => {
	jd.init(e, t), Z.init(e, t);
}), Wh = /*@__PURE__*/ W("ZodNanoID", (e, t) => {
	Md.init(e, t), Z.init(e, t);
}), Gh = /*@__PURE__*/ W("ZodCUID", (e, t) => {
	Nd.init(e, t), Z.init(e, t);
}), Kh = /*@__PURE__*/ W("ZodCUID2", (e, t) => {
	Pd.init(e, t), Z.init(e, t);
}), qh = /*@__PURE__*/ W("ZodULID", (e, t) => {
	Fd.init(e, t), Z.init(e, t);
}), Jh = /*@__PURE__*/ W("ZodXID", (e, t) => {
	Id.init(e, t), Z.init(e, t);
}), Yh = /*@__PURE__*/ W("ZodKSUID", (e, t) => {
	Ld.init(e, t), Z.init(e, t);
}), Xh = /*@__PURE__*/ W("ZodIPv4", (e, t) => {
	Hd.init(e, t), Z.init(e, t);
}), Zh = /*@__PURE__*/ W("ZodIPv6", (e, t) => {
	Gd.init(e, t), Z.init(e, t);
}), Qh = /*@__PURE__*/ W("ZodCIDRv4", (e, t) => {
	Kd.init(e, t), Z.init(e, t);
}), $h = /*@__PURE__*/ W("ZodCIDRv6", (e, t) => {
	Jd.init(e, t), Z.init(e, t);
}), eg = /*@__PURE__*/ W("ZodBase64", (e, t) => {
	Zd.init(e, t), Z.init(e, t);
}), tg = /*@__PURE__*/ W("ZodBase64URL", (e, t) => {
	ef.init(e, t), Z.init(e, t);
}), ng = /*@__PURE__*/ W("ZodE164", (e, t) => {
	tf.init(e, t), Z.init(e, t);
}), rg = /*@__PURE__*/ W("ZodJWT", (e, t) => {
	rf.init(e, t), Z.init(e, t);
}), ig = /*@__PURE__*/ W("ZodNumber", (e, t) => {
	af.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => qm(e, t, n, r), e.isFinite = !0;
}, /*@__PURE__*/ Ol({
	minValue: (e) => {
		let { minimum: t, exclusiveMinimum: n } = Hm(e);
		return Math.max(t ?? -Infinity, n ?? -Infinity);
	},
	maxValue: (e) => {
		let { maximum: t, exclusiveMaximum: n } = Hm(e);
		return Math.min(t ?? Infinity, n ?? Infinity);
	},
	isInt: (e) => {
		let { isInt: t, multipleOf: n } = Hm(e);
		return !!t || !!n?.some(Number.isSafeInteger);
	},
	format: (e) => Hm(e).format ?? null
}, {
	gt(e, t) {
		return this.check(/* @__PURE__ */ Yp(e, t));
	},
	gte(e, t) {
		return this.check(/* @__PURE__ */ Xp(e, t));
	},
	min(e, t) {
		return this.check(/* @__PURE__ */ Xp(e, t));
	},
	lt(e, t) {
		return this.check(/* @__PURE__ */ qp(e, t));
	},
	lte(e, t) {
		return this.check(/* @__PURE__ */ Jp(e, t));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ Jp(e, t));
	},
	int(e) {
		return this.check(sg(e));
	},
	safe(e) {
		return this.check(sg(e));
	},
	positive(e) {
		return this.check(/* @__PURE__ */ Yp(0, e));
	},
	nonnegative(e) {
		return this.check(/* @__PURE__ */ Xp(0, e));
	},
	negative(e) {
		return this.check(/* @__PURE__ */ qp(0, e));
	},
	nonpositive(e) {
		return this.check(/* @__PURE__ */ Jp(0, e));
	},
	multipleOf(e, t) {
		return this.check(/* @__PURE__ */ Zp(e, t));
	},
	step(e, t) {
		return this.check(/* @__PURE__ */ Zp(e, t));
	},
	finite() {
		return this;
	}
}));
function ag(e) {
	return /* @__PURE__ */ Hp(ig, e);
}
var og = /*@__PURE__*/ W("ZodNumberFormat", (e, t) => {
	of.init(e, t), ig.init(e, t);
});
function sg(e) {
	return /* @__PURE__ */ Up(og, e);
}
var cg = /*@__PURE__*/ W("ZodBoolean", (e, t) => {
	sf.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => Jm(e, t, n, r);
});
function lg(e) {
	return /* @__PURE__ */ Wp(cg, e);
}
var ug = /*@__PURE__*/ W("ZodUnknown", (e, t) => {
	cf.init(e, t), X.init(e, t), e._zod.processJSONSchema = (e, t, n) => void 0;
});
function dg() {
	return /* @__PURE__ */ Gp(ug);
}
var fg = /*@__PURE__*/ W("ZodNever", (e, t) => {
	lf.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => Ym(e, t, n, r);
});
function pg(e) {
	return /* @__PURE__ */ Kp(fg, e);
}
var mg = /*@__PURE__*/ W("ZodArray", (e, t) => {
	jh(), pf.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => eh(e, t, n, r), e.element = t.element;
}, {
	min(e, t) {
		return this.check(/* @__PURE__ */ $p(e, t));
	},
	nonempty(e) {
		return this.check(/* @__PURE__ */ $p(1, e));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ Qp(e, t));
	},
	length(e, t) {
		return this.check(/* @__PURE__ */ em(e, t));
	},
	unwrap() {
		return this.element;
	}
});
function hg(e, t) {
	return /* @__PURE__ */ pm(mg, e, t);
}
var gg = /*@__PURE__*/ W("ZodObject", (e, t) => {
	jh(), yf.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => nh(e, t, n, r), Pl(e, "shape", (e) => e._zod.def.shape, !1);
}, {
	keyof() {
		return Sg(Object.keys(this._zod.def.shape));
	},
	catchall(e) {
		return this.clone(V(this._zod.def, { catchall: e }));
	},
	passthrough() {
		return this.clone(V(this._zod.def, { catchall: dg() }));
	},
	loose() {
		return this.clone(V(this._zod.def, { catchall: dg() }));
	},
	strict() {
		return this.clone(V(this._zod.def, { catchall: pg() }));
	},
	strip() {
		return this.clone(V(this._zod.def, { catchall: void 0 }));
	},
	extend(e) {
		return sl(this, e);
	},
	safeExtend(e) {
		return ll(this, e);
	},
	merge(e) {
		return ul(this, e);
	},
	pick(e) {
		return il(this, e);
	},
	omit(e) {
		return ol(this, e);
	},
	partial(...e) {
		return dl(Dg, this, e[0]);
	},
	exactPartial(...e) {
		return dl(kg, this, e[0], "exactPartial");
	},
	required(...e) {
		return fl(Lg, this, e[0]);
	}
});
function Q(e, t) {
	return new gg({
		type: "object",
		shape: e,
		catchall: pg(),
		...H(t)
	});
}
var _g = /*@__PURE__*/ W("ZodUnion", (e, t) => {
	xf.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => rh(e, t, n, r), e.options = t.options;
});
function vg(e, t) {
	return new _g({
		type: "union",
		options: e,
		...H(t)
	});
}
var yg = /*@__PURE__*/ W("ZodIntersection", (e, t) => {
	Sf.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => ih(e, t, n, r);
});
function bg(e, t) {
	return new yg({
		type: "intersection",
		left: e,
		right: t
	});
}
var xg = /*@__PURE__*/ W("ZodEnum", (e, t) => {
	Tf.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => Xm(e, t, n, r), e.enum = t.entries, e.options = [...e._zod.values];
	let n = new Set(Object.keys(t.entries));
	e.extract = (e, r) => {
		let i = {};
		for (let r of e) if (n.has(r)) i[r] = t.entries[r];
		else throw Error(`Key ${r} not found in enum`);
		return new xg({
			...t,
			checks: [],
			...H(r),
			entries: i
		});
	}, e.exclude = (e, r) => {
		let i = { ...t.entries };
		for (let t of e) if (n.has(t)) delete i[t];
		else throw Error(`Key ${t} not found in enum`);
		return new xg({
			...t,
			checks: [],
			...H(r),
			entries: i
		});
	};
});
function Sg(e, t) {
	return new xg({
		type: "enum",
		entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
		...H(t)
	});
}
var Cg = /*@__PURE__*/ W("ZodLiteral", (e, t) => {
	Ef.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => Zm(e, t, n, r), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
		if (t.values.length > 1) throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
		return t.values[0];
	} });
});
function wg(e, t) {
	return new Cg({
		type: "literal",
		values: Array.isArray(e) ? e : [e],
		...H(t)
	});
}
var Tg = /*@__PURE__*/ W("ZodTransform", (e, t) => {
	jh(), Df.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => $m(e, t, n, r), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new Hl(e.constructor.name);
		n.addIssue = (r) => {
			if (typeof r == "string") n.issues.push(wl(r, n.value, t));
			else {
				let t = r;
				t.fatal && (t.continue = !1), t.code ??= "custom", "input" in t || (t.input = n.value), t.inst ??= e, n.issues.push(wl(t));
			}
		};
		let i = t.transform(n.value, n);
		return i instanceof Promise ? i.then((e) => (n.value = e, n)) : (n.value = i, n);
	};
});
function Eg(e) {
	return new Tg({
		type: "transform",
		transform: e
	});
}
var Dg = /*@__PURE__*/ W("ZodOptional", (e, t) => {
	kf.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => mh(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Og(e) {
	return new Dg({
		type: "optional",
		innerType: e
	});
}
var kg = /*@__PURE__*/ W("ZodExactOptional", (e, t) => {
	Af.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => mh(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Ag(e) {
	return new kg({
		type: "optional",
		innerType: e
	});
}
var jg = /*@__PURE__*/ W("ZodNullable", (e, t) => {
	jf.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => ah(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Mg(e) {
	return new jg({
		type: "nullable",
		innerType: e
	});
}
var Ng = /*@__PURE__*/ W("ZodDefault", (e, t) => {
	Mf.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => lh(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Pg(e, t) {
	return new Ng({
		type: "default",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : Xc(t);
		}
	});
}
var Fg = /*@__PURE__*/ W("ZodPrefault", (e, t) => {
	Pf.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => uh(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Ig(e, t) {
	return new Fg({
		type: "prefault",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : Xc(t);
		}
	});
}
var Lg = /*@__PURE__*/ W("ZodNonOptional", (e, t) => {
	Ff.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => oh(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Rg(e, t) {
	return new Lg({
		type: "nonoptional",
		innerType: e,
		...H(t)
	});
}
var zg = /*@__PURE__*/ W("ZodCatch", (e, t) => {
	Rf.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => dh(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Bg(e, t) {
	return new zg({
		type: "catch",
		innerType: e,
		catchValue: typeof t == "function" ? t : Il(t)
	});
}
var Vg = /*@__PURE__*/ W("ZodPipe", (e, t) => {
	zf.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => fh(e, t, n, r), e.in = t.in, e.out = t.out;
});
function Hg(e, t) {
	return new Vg({
		type: "pipe",
		in: e,
		out: t
	});
}
var Ug = /*@__PURE__*/ W("ZodReadonly", (e, t) => {
	Vf.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => ph(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Wg(e) {
	return new Ug({
		type: "readonly",
		innerType: e
	});
}
var Gg = /*@__PURE__*/ W("ZodCustom", (e, t) => {
	Uf.init(e, t), X.init(e, t), e._zod.processJSONSchema = (t, n, r) => Qm(e, t, n, r);
});
function Kg(e, t = {}) {
	return /* @__PURE__ */ mm(Gg, e, t);
}
function qg(e, t) {
	return /* @__PURE__ */ hm(e, t);
}
// src/api/BelastungsplanProps.ts
var Jg = vg([Ph(), Q({
	text: Ph().optional(),
	bold: lg().optional(),
	color: Ph().optional()
})]), Yg = vg([ag().nonnegative(), Q({
	text: ag().nonnegative().optional(),
	bold: lg().optional(),
	color: Ph().optional()
})]), Xg = Q({
	above: Jg.optional(),
	middle: Jg.optional(),
	below: Jg.optional()
}), Zg = Q({
	zaehlstelle: Jg.optional(),
	stadtbezirk: Jg.optional(),
	datum: Jg.optional()
}), Qg = Q({
	zeitraum: Jg.optional(),
	zaehlwert: Jg.optional(),
	verkehrsart: Jg.optional()
}), $g = Q({
	metadata: Zg.default({}),
	legend: Qg.default({}),
	showNorthArrow: lg().default(!0),
	size: Ph().default("100%")
}), e_ = vg([
	Q({
		first: wg(1),
		second: wg(3)
	}),
	Q({
		first: wg(2),
		second: wg(4)
	}),
	Q({
		first: wg(5),
		second: wg(7)
	}),
	Q({
		first: wg(6),
		second: wg(8)
	})
]), t_ = vg([
	wg(1),
	wg(2),
	wg(3),
	wg(4)
]), n_ = Yg, r_ = Q({
	number: t_,
	visible: lg().default(!0),
	color: Ph().min(1).optional(),
	trafficCount: n_.optional()
});
function i_(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let [r, i] of e.entries()) n.has(i.number) && t.addIssue({
		code: "custom",
		message: `Pfeil ${i.number} wurde mehrfach angegeben.`,
		path: [r, "number"]
	}), n.add(i.number);
}
var a_ = hg(r_).superRefine(i_), o_ = r_.extend({ selected: lg().optional() }), s_ = hg(o_).superRefine(i_), c_ = Q({ number: t_ }), l_ = Q({
	half: ag().nonnegative(),
	max: ag().nonnegative()
}).refine((e) => e.half < e.max, {
	path: ["half"],
	message: "\"scale.half\" muss kleiner als \"scale.max\" sein."
}), u_ = Q({
	left: Xg.optional(),
	right: Xg.optional()
}), d_ = Q({
	visible: lg().default(!0),
	trafficCount: Yg.optional()
}), f_ = Q({
	arrows1And2: d_.optional(),
	arrows3And4: d_.optional(),
	svgLeft: d_.optional(),
	svgRight: d_.optional()
}), p_ = $g.extend({
	streetNames: u_.optional(),
	armPair: e_,
	clickable: lg().default(!0),
	arrows: s_.default([]),
	inactiveArrowColor: Ph().min(1).default("#9e9e9e"),
	sums: f_.optional(),
	scale: l_.optional()
}), m_ = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\"?>\n<?xml-stylesheet type=\"text/css\" href=\"style.css\"?>\n<svg\n        width=\"400mm\"\n        height=\"400mm\"\n        fill-rule=\"evenodd\"\n        stroke-linejoin=\"round\"\n        viewBox=\"0 0 1400 1400\"\n        xmlns=\"http://www.w3.org/2000/svg\">\n\n    <g id=\"querschnitt\">\n        <g id=\"strassenname\">\n            <text\n                    id=\"street_middle\"\n                    class=\"street-name\"\n                    x=\"697.23627\"\n                    y=\"704.51794\">Straßenname einzeilig\n            </text>\n\n            <text\n                    id=\"street_above\"\n                    class=\"street-name\"\n                    x=\"699.24969\"\n                    y=\"688.33734\">Langer Straßenname Zeile 1\n            </text>\n\n            <text\n                    id=\"street_below\"\n                    class=\"street-name\"\n                    x=\"699.24969\"\n                    y=\"720.33734\">Langer Straßenname Zeile 2\n            </text>\n        </g>\n\n        <!--\n          Straßennamen für die klickbare QJS-Variante.\n\n          Die gerenderte SVG enthält diese Gruppe nur für die klickbare\n          Komponente. Die einzelnen Textfelder werden abhängig von\n          streetNames.left und streetNames.right eingefügt.\n        -->\n        <g id=\"street_sides\">\n            <g id=\"street_left\">\n                <text\n                        id=\"street_left_middle\"\n                        class=\"street-name street-name-left\"\n                        x=\"68.368858\"\n                        y=\"712.17938\">\n                    Straßenname links\n                </text>\n\n                <text\n                        id=\"street_left_above\"\n                        class=\"street-name street-name-left\"\n                        x=\"68.368858\"\n                        y=\"691.19336\">\n                    Straßenname links oben\n                </text>\n\n                <text\n                        id=\"street_left_below\"\n                        class=\"street-name street-name-left\"\n                        x=\"68.368858\"\n                        y=\"732.95062\">\n                    Straßenname links unten\n                </text>\n            </g>\n\n            <g id=\"street_right\">\n                <text\n                        id=\"street_right_middle\"\n                        class=\"street-name street-name-right\"\n                        x=\"1332.2212\"\n                        y=\"712.01141\">\n                    Straßenname rechts\n                </text>\n\n                <text\n                        id=\"street_right_above\"\n                        class=\"street-name street-name-right\"\n                        x=\"1332.2212\"\n                        y=\"691.19336\">\n                    Straßenname rechts oben\n                </text>\n\n                <text\n                        id=\"street_right_below\"\n                        class=\"street-name street-name-right\"\n                        x=\"1332.2212\"\n                        y=\"732.95062\">\n                    Straßenname rechts unten\n                </text>\n            </g>\n        </g>\n\n        <!--\n          Knotenarmnummern für die klickbare QJS-Variante.\n\n          Die gerenderte SVG enthält diese Gruppe nur für die klickbare\n          Komponente.\n        -->\n        <g id=\"arm_numbers\">\n            <g id=\"arm_number_left\">\n                <circle\n                        id=\"arm_number_left_circle\"\n                        class=\"arm-number-circle\"\n                        cx=\"476\"\n                        cy=\"700\"\n                        r=\"20.487822\"/>\n\n                <text\n                        id=\"arm_number_left_text\"\n                        class=\"arm-number-text\"\n                        x=\"476\"\n                        y=\"700\">0\n                </text>\n            </g>\n\n            <g id=\"arm_number_right\">\n                <circle\n                        id=\"arm_number_right_circle\"\n                        class=\"arm-number-circle\"\n                        cx=\"924\"\n                        cy=\"700\"\n                        r=\"20.487822\"/>\n\n                <text\n                        id=\"arm_number_right_text\"\n                        class=\"arm-number-text\"\n                        x=\"924\"\n                        y=\"700\">0\n                </text>\n            </g>\n        </g>\n\n        <!-- Normale Pfeilgeometrie ohne Zählwerte und Summen -->\n        <g id=\"arrows\">\n            <g id=\"arrows_1_and_2\">\n                <g id=\"arrow1\">\n                    <path\n                            id=\"arrow1_shaft\"\n                            class=\"arrow-shaft\"\n                            d=\"m 245,567 v -20 h 909.4546 v 20 z\"/>\n\n                    <path\n                            id=\"arrow1_tip\"\n                            class=\"arrow-tip\"\n                            d=\"m 221.73348,557.05942 19.31149,-18.45207 0.0167,36.84587 z\"/>\n                </g>\n\n                <g id=\"arrow2\">\n                    <path\n                            id=\"arrow2_shaft\"\n                            class=\"arrow-shaft\"\n                            d=\"m 245.31124,623 v -20 h 909.68866 v 20 z\"/>\n\n                    <path\n                            id=\"arrow2_tip\"\n                            class=\"arrow-tip\"\n                            d=\"m 1178.1206,613.06771 -19.3115,-18.45207 -0.017,36.84587 z\"/>\n                </g>\n            </g>\n\n            <g id=\"arrows_3_and_4\">\n                <g id=\"arrow3\">\n                    <path\n                            id=\"arrow3_shaft\"\n                            class=\"arrow-shaft\"\n                            d=\"m 245,804.99999 v -20 h 910.1007 v 20 z\"/>\n\n                    <path\n                            id=\"arrow3_tip\"\n                            class=\"arrow-tip\"\n                            d=\"m 221.49329,795.09394 19.31149,-18.45207 0.0169,36.84587 z\"/>\n                </g>\n\n                <g id=\"arrow4\">\n                    <path\n                            id=\"arrow4_shaft\"\n                            class=\"arrow-shaft\"\n                            d=\"m 244.89933,860.99999 v -20 H 1155 v 20 z\"/>\n\n                    <path\n                            id=\"arrow4_tip\"\n                            class=\"arrow-tip\"\n                            d=\"m 1178.1774,850.90543 -19.3115,-18.45207 -0.017,36.84587 z\"/>\n                </g>\n            </g>\n        </g>\n\n        <!-- Zählwerte der normalen QJS-Pfeile -->\n        <g id=\"arrow_traffic_counts\">\n            <text\n                    id=\"arrow1_zaehlwert_text\"\n                    class=\"arrow-value\"\n                    x=\"215.24681\"\n                    y=\"563.97406\">123456\n            </text>\n\n            <text\n                    id=\"arrow2_zaehlwert_text\"\n                    class=\"arrow-value\"\n                    x=\"215.83165\"\n                    y=\"619.97406\">123456\n            </text>\n\n            <text\n                    id=\"arrow3_zaehlwert_text\"\n                    class=\"arrow-value\"\n                    x=\"1274.4691\"\n                    y=\"801.97406\">123456\n            </text>\n\n            <text\n                    id=\"arrow4_zaehlwert_text\"\n                    class=\"arrow-value\"\n                    x=\"1274.4691\"\n                    y=\"857.97406\">123456\n            </text>\n        </g>\n\n        <!-- Summen der normalen QJS-Variante -->\n        <g id=\"arrow_sums\">\n            <path\n                    id=\"arrows_1_and_2_sum_line\"\n                    class=\"sum-line\"\n                    d=\"m 133.56306,626.5 h 80.44096 v 1.0263 h -80.44096 z\"/>\n\n            <text\n                    id=\"arrows_1_and_2_sum_text\"\n                    class=\"arrows-sum\"\n                    x=\"215.26794\"\n                    y=\"647.69934\">123456\n            </text>\n\n            <path\n                    id=\"arrows_3_and_4_sum_line\"\n                    class=\"sum-line\"\n                    d=\"m 1186.6029,864.49999 h 87.5595 v 1.0263 h -87.5595 z\"/>\n\n            <text\n                    id=\"arrows_3_and_4_sum_text\"\n                    class=\"arrows-sum\"\n                    x=\"1274.8474\"\n                    y=\"885.69934\">123456\n            </text>\n\n            <text\n                    id=\"arrows_1_to_4_sum_left_text\"\n                    class=\"arrows-sum\"\n                    x=\"215.22824\"\n                    y=\"707.44586\">123456\n            </text>\n\n            <text\n                    id=\"arrows_1_to_4_sum_right_text\"\n                    class=\"arrows-sum\"\n                    x=\"1274.7208\"\n                    y=\"708.8515\">123456\n            </text>\n        </g>\n\n        <!--\n          Pfeilgeometrie für <qjs-belastungsplan-clickable>.\n\n          Diese Pfeile stammen aus der fachlichen klickbaren Vorlage:\n          - langer Schaft von x=70 bis x=1330;\n          - Schafthöhe 28 SVG-Einheiten;\n          - größere Pfeilspitzen;\n          - keine Zählwerte und keine Summen.\n\n          Die gerenderte SVG enthält diese Gruppe nur für die klickbare\n          Komponente.\n        -->\n        <g id=\"clickable_arrows\">\n            <g id=\"clickable_arrow1\">\n                <path\n                        id=\"clickable_arrow1_shaft\"\n                        class=\"clickable-arrow-shaft\"\n                        d=\"M 69.999999,567 V 539 H 1330 v 27.998 z\"/>\n\n                <path\n                        id=\"clickable_arrow1_tip\"\n                        class=\"clickable-arrow-tip\"\n                        d=\"m 15265.992,17469.828 -304.316,176.002 -0.265,-351.547 z\"\n                        transform=\"matrix(-0.09192953,0,0,-0.07964786,1438.3955,1944.4526)\"/>\n            </g>\n\n            <g id=\"clickable_arrow2\">\n                <path\n                        id=\"clickable_arrow2_shaft\"\n                        class=\"clickable-arrow-shaft\"\n                        d=\"M 69.999999,623 V 595 H 1330 v 27.997 z\"/>\n\n                <path\n                        id=\"clickable_arrow2_tip\"\n                        class=\"clickable-arrow-tip\"\n                        d=\"m 15265.992,17469.828 -304.316,176.002 -0.265,-351.547 z\"\n                        transform=\"matrix(0.09192953,0,0,0.07964786,-38.395512,-782.45264)\"/>\n            </g>\n\n            <g id=\"clickable_arrow3\">\n                <path\n                        id=\"clickable_arrow3_shaft\"\n                        class=\"clickable-arrow-shaft\"\n                        d=\"m 69.999999,804.99999 v -28 H 1330 v 27.997 z\"/>\n\n                <path\n                        id=\"clickable_arrow3_tip\"\n                        class=\"clickable-arrow-tip\"\n                        d=\"m 15265.992,17469.828 -304.316,176.002 -0.265,-351.547 z\"\n                        transform=\"matrix(-0.09192953,0,0,-0.07964786,1438.3955,2182.4526)\"/>\n            </g>\n\n            <g id=\"clickable_arrow4\">\n                <path\n                        id=\"clickable_arrow4_shaft\"\n                        class=\"clickable-arrow-shaft\"\n                        d=\"m 69.999999,860.99999 v -28 H 1330 v 27.997 z\"/>\n\n                <path\n                        id=\"clickable_arrow4_tip\"\n                        class=\"clickable-arrow-tip\"\n                        d=\"m 15265.992,17469.828 -304.316,176.002 -0.265,-351.547 z\"\n                        transform=\"matrix(0.09192953,0,0,0.07964786,-38.395512,-544.45264)\"/>\n            </g>\n        </g>\n    </g>\n</svg>\n", h_ = "text{fill:#000;font-family:Arial,sans-serif;font-size:20px}.arrows-sum{font-weight:700}.arrow-value,.arrows-sum{text-align:end;writing-mode:rl-tb;direction:rtl}.street-name{text-anchor:middle}.street-name-left{text-anchor:start;direction:ltr}.street-name-right{text-anchor:end;direction:ltr}.arm-number-circle{fill:none;stroke:#000;stroke-width:1.02435px}.arm-number-text{text-anchor:middle;dominant-baseline:central;fill:#000;font-size:33.4058px}.arrow-shaft,.clickable-arrow-shaft,.sum-line{fill:#000}.arrow-tip{fill:none;stroke:#000;stroke-width:1.75px}.clickable-arrow-tip{fill:#000;stroke:none;stroke-width:1.75px}", g_ = {
	"1/3": {
		rotation: -90,
		left: 3,
		right: 1
	},
	"2/4": {
		rotation: 0,
		left: 4,
		right: 2
	},
	"5/7": {
		rotation: -45,
		left: 7,
		right: 5
	},
	"6/8": {
		rotation: 45,
		left: 8,
		right: 6
	}
};
function __(e) {
	let t = `${e.first}/${e.second}`, n = `${e.first} / ${e.second}`, r = g_[t];
	if (!r) throw Error(`[QJS] Ungültiges Knotenarm-Paar: ${n}.`);
	return { ...r };
}
$g.extend({
	streetName: Xg.optional(),
	armPair: e_,
	arrows: a_.default([]),
	sums: f_.optional(),
	scale: l_.optional()
});
// src/qjs/config/QjsSvgId.ts
var $ = {
	querschnitt: "querschnitt",
	streetName: {
		group: "strassenname",
		single: "street_middle",
		firstLine: "street_above",
		secondLine: "street_below"
	},
	streetNames: {
		group: "street_sides",
		left: {
			group: "street_left",
			above: "street_left_above",
			middle: "street_left_middle",
			below: "street_left_below"
		},
		right: {
			group: "street_right",
			above: "street_right_above",
			middle: "street_right_middle",
			below: "street_right_below"
		}
	},
	armNumbers: {
		group: "arm_numbers",
		left: {
			group: "arm_number_left",
			text: "arm_number_left_text",
			x: 476,
			y: 700
		},
		right: {
			group: "arm_number_right",
			text: "arm_number_right_text",
			x: 924,
			y: 700
		}
	},
	normalArrows: {
		group: "arrows",
		firstPair: "arrows_1_and_2",
		secondPair: "arrows_3_and_4"
	},
	normalArrowTrafficCounts: { group: "arrow_traffic_counts" },
	normalArrowSums: { group: "arrow_sums" },
	clickableArrows: { group: "clickable_arrows" },
	arrow(e) {
		return {
			group: `arrow${e}`,
			shaft: `arrow${e}_shaft`,
			tip: `arrow${e}_tip`,
			trafficCount: `arrow${e}_zaehlwert_text`
		};
	},
	clickableArrow(e) {
		return {
			group: `clickable_arrow${e}`,
			shaft: `clickable_arrow${e}_shaft`,
			tip: `clickable_arrow${e}_tip`
		};
	},
	sums: {
		arrows1And2: {
			line: "arrows_1_and_2_sum_line",
			trafficCount: "arrows_1_and_2_sum_text"
		},
		arrows3And4: {
			line: "arrows_3_and_4_sum_line",
			trafficCount: "arrows_3_and_4_sum_text"
		},
		svgLeft: "arrows_1_to_4_sum_left_text",
		svgRight: "arrows_1_to_4_sum_right_text"
	}
};
// src/qjs/config/QjsSvgConfig.ts
function v_(e, t) {
	return {
		sourceId: e,
		...t === void 0 ? {} : { children: t }
	};
}
function y_(e) {
	return e === void 0 ? !1 : typeof e != "object" || e.text !== void 0;
}
function b_(e) {
	return v_($.querschnitt, [
		...x_(e.streetNames),
		...S_(),
		...C_(e.arrows)
	]);
}
function x_(e) {
	let t = $.streetNames, n = [];
	return y_(e?.left?.above) && n.push(v_(t.left.above)), y_(e?.left?.middle) && n.push(v_(t.left.middle)), y_(e?.left?.below) && n.push(v_(t.left.below)), y_(e?.right?.above) && n.push(v_(t.right.above)), y_(e?.right?.middle) && n.push(v_(t.right.middle)), y_(e?.right?.below) && n.push(v_(t.right.below)), n.length > 0 ? [v_(t.group, n)] : [];
}
function S_() {
	return [v_($.armNumbers.group)];
}
function C_(e) {
	let t = e.filter((e) => e.visible).map((e) => ({
		sourceId: $.clickableArrow(e.number).group,
		attributes: { "data-arrow-number": String(e.number) }
	}));
	return t.length > 0 ? [v_($.clickableArrows.group, t)] : [];
}
// src/qjs/core/QjsFactory.ts
var w_ = class {
	templates = /* @__PURE__ */ new Map();
	constructor(e) {
		let t = new DOMParser().parseFromString(e, "image/svg+xml");
		for (let e of t.querySelectorAll("[id]")) this.templates.set(e.id, e);
	}
	create(e, t) {
		let n = this.createElement(t);
		return e.append(n), n;
	}
	createElement(e) {
		let t = this.templates.get(e.sourceId);
		if (!t) throw Error(`[QJS] SVG-Element "${e.sourceId}" in der Vorlage nicht gefunden.`);
		let n = t.cloneNode(e.children === void 0);
		n.id = e.targetId ?? e.sourceId;
		for (let [t, r] of Object.entries(e.attributes ?? {})) n.setAttribute(t, r);
		for (let t of e.children ?? []) n.append(this.createElement(t));
		return n;
	}
}, T_ = class {
	svg;
	constructor(e) {
		this.svg = e;
	}
	renderStreetName(e) {
		let t = $.streetName;
		yc(this.svg, t.single, e?.middle), yc(this.svg, t.firstLine, e?.above), yc(this.svg, t.secondLine, e?.below);
	}
	renderStreetNames(e) {
		let t = $.streetNames;
		this.renderStreetNameSide(t.left, e?.left), this.renderStreetNameSide(t.right, e?.right);
	}
	renderStreetNameSide(e, t) {
		yc(this.svg, e.above, t?.above), yc(this.svg, e.middle, t?.middle), yc(this.svg, e.below, t?.below);
	}
	renderArrows(e) {
		for (let t of e) {
			if (!t.visible) continue;
			let e = $.arrow(t.number);
			this.svg.color(e.shaft, t.color), yc(this.svg, e.trafficCount, t.trafficCount);
		}
	}
	renderClickableArrows(e) {
		for (let t of e) {
			if (!t.visible) continue;
			let e = $.clickableArrow(t.number);
			this.svg.color(e.shaft, t.color), this.svg.color(e.tip, t.color);
		}
	}
	renderSums(e) {
		e && (e.arrows1And2?.visible && this.renderPairSum($.sums.arrows1And2, e.arrows1And2), e.arrows3And4?.visible && this.renderPairSum($.sums.arrows3And4, e.arrows3And4), e.svgLeft?.visible && this.renderTextSum($.sums.svgLeft, e.svgLeft), e.svgRight?.visible && this.renderTextSum($.sums.svgRight, e.svgRight));
	}
	renderRotation(e) {
		this.svg.rotate($.querschnitt, e, 700, 700);
	}
	renderArmNumbers(e) {
		let t = $.armNumbers;
		this.renderArmNumber(t.left, e.left, e.rotation), this.renderArmNumber(t.right, e.right, e.rotation);
	}
	renderArmNumber(e, t, n) {
		this.svg.text(e.text, t), this.svg.rotate(e.text, -n, e.x, e.y);
	}
	renderPairSum(e, t) {
		yc(this.svg, e.trafficCount, t.trafficCount);
	}
	renderTextSum(e, t) {
		yc(this.svg, e, t.trafficCount);
	}
}, E_ = /*#__PURE__*/ ((e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
})(/* @__PURE__ */ Jr({
	__name: "QjsBelastungsplanClickable.ce",
	props: Dc(p_),
	emits: [
		"print",
		"arrow-click",
		"validation-error"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = /* @__PURE__ */ sn(), o, s = new w_(m_), c = us(() => p_.safeParse(r)), l = [mc, h_].join("\n"), u = us(() => {
			let e = c.value;
			return e.success ? e.data.arrows.map(({ selected: t, color: n, ...r }) => t ? {
				...r,
				color: n
			} : {
				...r,
				color: e.data.inactiveArrowColor
			}) : [];
		});
		function d(e) {
			if (!(e.target instanceof Element)) return;
			let t = c.value;
			if (!t.success || !t.data.clickable) return;
			let n = e.target.closest("svg [data-arrow-number]"), r = Number(n?.dataset.arrowNumber);
			r < 1 || r > 4 || !Number.isInteger(r) || i("arrow-click", { number: r });
		}
		async function f() {
			let e = c.value;
			if (!e.success) {
				i("validation-error", Oc(e.error));
				return;
			}
			let t = e.data;
			if (await Hn(), o = Tc(a.value, l, "QJS"), !o) throw Error("[QJS Clickable] SVG konnte nicht erstellt werden.");
			s.create(o, b_(t)), wc(o, t.metadata, t.legend, t.showNorthArrow, t.scale);
			let n = new T_(new hc(o)), r = __(t.armPair);
			n.renderStreetNames(t.streetNames), n.renderArmNumbers(r), n.renderClickableArrows(u.value), n.renderRotation(r.rotation), i("print", Ec(o));
		}
		function p() {
			return Ec(o);
		}
		return t({ exportSvg: p }), ui(() => {
			f();
		}), Lr(r, () => {
			f();
		}, { deep: !0 }), (e, t) => (fo(), _o("div", {
			ref_key: "svgContainer",
			ref: a,
			class: be({ clickable: c.value.data?.clickable }),
			style: he({ width: c.value.data?.size }),
			onClick: d
		}, null, 6));
	}
}), [["styles", [".clickable [data-arrow-number]{cursor:pointer}"]]]);
// src/qjs/qjs-belastungsplan-clickable.ts
customElements.define("qjs-belastungsplan-clickable", /* @__PURE__ */ tc(E_));
export { e_ as QjsArmPairSchema, c_ as QjsArrowClickDetailSchema, o_ as QjsClickableArrowSchema, p_ as QjsClickableSchema };
