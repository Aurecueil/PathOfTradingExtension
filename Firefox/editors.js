// Path of Trading • AGPL-3.0 • bundled Svelte editors and app symbol logic. See ../sources
(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // ../../node_modules/esm-env/dev-fallback.js
  var node_env = globalThis.process?.env?.NODE_ENV;
  var dev_fallback_default = node_env && !node_env.toLowerCase().startsWith("prod");

  // ../../node_modules/svelte/src/internal/shared/utils.js
  var is_array = Array.isArray;
  var index_of = Array.prototype.indexOf;
  var includes = Array.prototype.includes;
  var array_from = Array.from;
  var object_keys = Object.keys;
  var define_property = Object.defineProperty;
  var get_descriptor = Object.getOwnPropertyDescriptor;
  var get_descriptors = Object.getOwnPropertyDescriptors;
  var object_prototype = Object.prototype;
  var array_prototype = Array.prototype;
  var get_prototype_of = Object.getPrototypeOf;
  var is_extensible = Object.isExtensible;
  var has_own_property = Object.prototype.hasOwnProperty;
  var noop = () => {
  };
  function run(fn) {
    return fn();
  }
  function run_all(arr) {
    for (var i = 0; i < arr.length; i++) {
      arr[i]();
    }
  }
  function deferred() {
    var resolve;
    var reject;
    var promise = new Promise((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  }

  // ../../node_modules/svelte/src/internal/client/constants.js
  var DERIVED = 1 << 1;
  var EFFECT = 1 << 2;
  var MANAGED_EFFECT = 1 << 24;
  var BLOCK_EFFECT = 1 << 4;
  var BRANCH_EFFECT = 1 << 5;
  var ROOT_EFFECT = 1 << 6;
  var BOUNDARY_EFFECT = 1 << 7;
  var PAUSED = 1 << 8;
  var CONNECTED = 1 << 9;
  var DIRTY = 1 << 11;
  var MAYBE_DIRTY = 1 << 12;
  var INERT = 1 << 13;
  var DESTROYED = 1 << 14;
  var REACTION_RAN = 1 << 15;
  var DESTROYING = 1 << 25;
  var EFFECT_TRANSPARENT = 1 << 16;
  var EAGER_EFFECT = 1 << 17;
  var EFFECT_PRESERVED = 1 << 19;
  var EFFECT_OFFSCREEN = 1 << 28;
  var EFFECT_POST_COMMIT = 1 << 20;
  var REACTION_IS_UPDATING = 1 << 21;
  var ASYNC = 1 << 22;
  var ERROR_VALUE = 1 << 23;
  var HAS_ABORT_CONTROLLER = 1 << 27;
  var ASSIGNED = 1 << 26;
  var STATE_SYMBOL = /* @__PURE__ */ Symbol("$state");
  var COMPONENT_SYMBOL = /* @__PURE__ */ Symbol("component");
  var LEGACY_PROPS = /* @__PURE__ */ Symbol("legacy props");
  var PROXY_PATH_SYMBOL = /* @__PURE__ */ Symbol("proxy path");
  var ATTRIBUTES_CACHE = /* @__PURE__ */ Symbol("attributes");
  var CLASS_CACHE = /* @__PURE__ */ Symbol("class");
  var STYLE_CACHE = /* @__PURE__ */ Symbol("style");
  var TEXT_CACHE = /* @__PURE__ */ Symbol("text");
  var FORM_RESET_HANDLER = /* @__PURE__ */ Symbol("form reset");
  var HMR_ANCHOR = /* @__PURE__ */ Symbol("hmr anchor");
  var STALE_REACTION = new class StaleReactionError extends Error {
    name = "StaleReactionError";
    message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
  }();
  var IS_XHTML = (
    // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
    !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
  );
  var ELEMENT_NODE = 1;
  var TEXT_NODE = 3;
  var COMMENT_NODE = 8;
  var DOCUMENT_FRAGMENT_NODE = 11;
  var CUSTOM_RENDERER_NODE_TYPE_MAP = (
    /** @type {const} */
    {
      fragment: DOCUMENT_FRAGMENT_NODE,
      element: ELEMENT_NODE,
      text: TEXT_NODE,
      comment: COMMENT_NODE
    }
  );

  // ../../node_modules/svelte/src/internal/client/reactivity/equality.js
  function equals(value) {
    return value === this.v;
  }
  function safe_not_equal(a, b) {
    return a != a ? b == b : a !== b || a !== null && typeof a === "object" || typeof a === "function";
  }
  function safe_equals(value) {
    return !safe_not_equal(value, this.v);
  }

  // ../../node_modules/svelte/src/internal/shared/errors.js
  function invariant_violation(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"invariant_violation"}
${`An invariant violation occurred, meaning Svelte's internal assumptions were flawed. This is a bug in Svelte, not your app \u2014 please open an issue at https://github.com/sveltejs/svelte, citing the following message: "${values.message}"`}
https://svelte.dev/e/${"invariant_violation"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"invariant_violation"}`);
    }
  }
  function lifecycle_outside_component(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"lifecycle_outside_component"}
${`\`${values.name}(...)\` can only be used during component initialisation`}
https://svelte.dev/e/${"lifecycle_outside_component"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"lifecycle_outside_component"}`);
    }
  }

  // ../../node_modules/svelte/src/internal/client/errors.js
  function bind_invalid_checkbox_value(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"bind_invalid_checkbox_value"}
${`Using \`bind:value\` together with a checkbox input is not allowed. Use \`bind:checked\` instead`}
https://svelte.dev/e/${"bind_invalid_checkbox_value"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"bind_invalid_checkbox_value"}`);
    }
  }
  function custom_renderer_unsupported_operation(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"custom_renderer_unsupported_operation"}
${`\`${values.operation}\` is not supported when rendering with a custom renderer`}
https://svelte.dev/e/${"custom_renderer_unsupported_operation"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"custom_renderer_unsupported_operation"}`);
    }
  }
  function derived_references_self(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"derived_references_self"}
${`A derived value cannot reference itself recursively`}
https://svelte.dev/e/${"derived_references_self"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"derived_references_self"}`);
    }
  }
  function each_key_duplicate(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"each_key_duplicate"}
${values?.value !== void 0 ? `Keyed each block has duplicate key \`${values.value}\` at indexes ${values.a} and ${values.b}` : `Keyed each block has duplicate key at indexes ${values.a} and ${values.b}`}
https://svelte.dev/e/${"each_key_duplicate"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"each_key_duplicate"}`);
    }
  }
  function each_key_volatile(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"each_key_volatile"}
${`Keyed each block has key that is not idempotent \u2014 the key for item at index ${values.index} was \`${values.a}\` but is now \`${values.b}\`. Keys must be the same each time for a given item`}
https://svelte.dev/e/${"each_key_volatile"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"each_key_volatile"}`);
    }
  }
  function effect_in_teardown(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"effect_in_teardown"}
${`\`${values.rune}\` cannot be used inside an effect cleanup function`}
https://svelte.dev/e/${"effect_in_teardown"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"effect_in_teardown"}`);
    }
  }
  function effect_in_unowned_derived(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"effect_in_unowned_derived"}
${`Effect cannot be created inside a \`$derived\` value that was not itself created inside an effect`}
https://svelte.dev/e/${"effect_in_unowned_derived"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"effect_in_unowned_derived"}`);
    }
  }
  function effect_orphan(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"effect_orphan"}
${`\`${values.rune}\` can only be used inside an effect (e.g. during component initialisation)`}
https://svelte.dev/e/${"effect_orphan"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"effect_orphan"}`);
    }
  }
  function effect_update_depth_exceeded(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"effect_update_depth_exceeded"}
${`Maximum update depth exceeded. This typically indicates that an effect reads and writes the same piece of state`}
https://svelte.dev/e/${"effect_update_depth_exceeded"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"effect_update_depth_exceeded"}`);
    }
  }
  function hydration_failed(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"hydration_failed"}
${`Failed to hydrate the application`}
https://svelte.dev/e/${"hydration_failed"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"hydration_failed"}`);
    }
  }
  function invalid_bundler_config(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"invalid_bundler_config"}
${`Svelte's DOM operations have not been initialized. This can happen if a bundler incorrectly removes side-effect-only imports. Check the \`sideEffects\` setting in your package.json`}
https://svelte.dev/e/${"invalid_bundler_config"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"invalid_bundler_config"}`);
    }
  }
  function props_invalid_value(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"props_invalid_value"}
${`Cannot do \`bind:${values.key}={undefined}\` when \`${values.key}\` has a fallback value`}
https://svelte.dev/e/${"props_invalid_value"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"props_invalid_value"}`);
    }
  }
  function rune_outside_svelte(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"rune_outside_svelte"}
${`The \`${values.rune}\` rune is only available inside \`.svelte\` and \`.svelte.js/ts\` files`}
https://svelte.dev/e/${"rune_outside_svelte"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"rune_outside_svelte"}`);
    }
  }
  function state_descriptors_fixed(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"state_descriptors_fixed"}
${`Property descriptors defined on \`$state\` objects must contain \`value\` and always be \`enumerable\`, \`configurable\` and \`writable\`.`}
https://svelte.dev/e/${"state_descriptors_fixed"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"state_descriptors_fixed"}`);
    }
  }
  function state_prototype_fixed(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"state_prototype_fixed"}
${`Cannot set prototype of \`$state\` object`}
https://svelte.dev/e/${"state_prototype_fixed"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"state_prototype_fixed"}`);
    }
  }
  function state_unsafe_mutation(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"state_unsafe_mutation"}
${`Updating state inside \`$derived(...)\`, \`$inspect(...)\` or a template expression is forbidden. If the value should not be reactive, declare it without \`$state\``}
https://svelte.dev/e/${"state_unsafe_mutation"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"state_unsafe_mutation"}`);
    }
  }
  function svelte_boundary_reset_onerror(values) {
    if (dev_fallback_default) {
      const error = new Error(`${"svelte_boundary_reset_onerror"}
${`A \`<svelte:boundary>\` \`reset\` function cannot be called while an error is still being handled`}
https://svelte.dev/e/${"svelte_boundary_reset_onerror"}`);
      error.name = "Svelte error";
      throw error;
    } else {
      throw new Error(`https://svelte.dev/e/${"svelte_boundary_reset_onerror"}`);
    }
  }

  // ../../node_modules/svelte/src/internal/client/warnings.js
  var bold = "font-weight: bold";
  var normal = "font-weight: normal";
  function await_reactivity_loss(values) {
    if (dev_fallback_default) {
      console.warn(
        `%c[svelte] ${"await_reactivity_loss"}
%c${`Detected reactivity loss when reading \`${values.name}\`. This happens when state is read in an async function after an earlier \`await\``}
https://svelte.dev/e/${"await_reactivity_loss"}`,
        bold,
        normal
      );
    } else {
      console.warn(`https://svelte.dev/e/${"await_reactivity_loss"}`);
    }
  }
  function await_waterfall(values) {
    if (dev_fallback_default) {
      console.warn(
        `%c[svelte] ${"await_waterfall"}
%c${`An async derived, \`${values.name}\` (${values.location}) was not read immediately after it resolved. This often indicates an unnecessary waterfall, which can slow down your app`}
https://svelte.dev/e/${"await_waterfall"}`,
        bold,
        normal
      );
    } else {
      console.warn(`https://svelte.dev/e/${"await_waterfall"}`);
    }
  }
  function derived_inert(values) {
    if (dev_fallback_default) {
      console.warn(
        `%c[svelte] ${"derived_inert"}
%c${`Reading a derived belonging to a now-destroyed effect may result in stale values`}
https://svelte.dev/e/${"derived_inert"}`,
        bold,
        normal
      );
    } else {
      console.warn(`https://svelte.dev/e/${"derived_inert"}`);
    }
  }
  function flush_sync_ignored(values) {
    if (dev_fallback_default) {
      console.warn(
        `%c[svelte] ${"flush_sync_ignored"}
%c${`In Svelte 6, \`flushSync\` will be a no-op while updates are being processed. Its callback will still run, but pending updates will not be flushed by this call. Using the \`experimental.async\` flag opts into this behaviour today`}
https://svelte.dev/e/${"flush_sync_ignored"}`,
        bold,
        normal
      );
    } else {
      console.warn(`https://svelte.dev/e/${"flush_sync_ignored"}`);
    }
  }
  function hydration_attribute_changed(values) {
    if (dev_fallback_default) {
      console.warn(
        `%c[svelte] ${"hydration_attribute_changed"}
%c${`The \`${values.attribute}\` attribute on \`${values.html}\` changed its value between server and client renders. The client value, \`${values.value}\`, will be ignored in favour of the server value`}
https://svelte.dev/e/${"hydration_attribute_changed"}`,
        bold,
        normal
      );
    } else {
      console.warn(`https://svelte.dev/e/${"hydration_attribute_changed"}`);
    }
  }
  function hydration_mismatch(values) {
    if (dev_fallback_default) {
      console.warn(
        `%c[svelte] ${"hydration_mismatch"}
%c${values?.location !== void 0 ? `Hydration failed because the initial UI does not match what was rendered on the server. The error occurred near ${values.location}` : `Hydration failed because the initial UI does not match what was rendered on the server`}
https://svelte.dev/e/${"hydration_mismatch"}`,
        bold,
        normal
      );
    } else {
      console.warn(`https://svelte.dev/e/${"hydration_mismatch"}`);
    }
  }
  function lifecycle_double_unmount(values) {
    if (dev_fallback_default) {
      console.warn(
        `%c[svelte] ${"lifecycle_double_unmount"}
%c${`Tried to unmount a component that was not mounted`}
https://svelte.dev/e/${"lifecycle_double_unmount"}`,
        bold,
        normal
      );
    } else {
      console.warn(`https://svelte.dev/e/${"lifecycle_double_unmount"}`);
    }
  }
  function select_multiple_invalid_value(values) {
    if (dev_fallback_default) {
      console.warn(
        `%c[svelte] ${"select_multiple_invalid_value"}
%c${`The \`value\` property of a \`<select multiple>\` element should be an array, but it received a non-array value. The selection will be kept as is.`}
https://svelte.dev/e/${"select_multiple_invalid_value"}`,
        bold,
        normal
      );
    } else {
      console.warn(`https://svelte.dev/e/${"select_multiple_invalid_value"}`);
    }
  }
  function state_proxy_equality_mismatch(values) {
    if (dev_fallback_default) {
      console.warn(
        `%c[svelte] ${"state_proxy_equality_mismatch"}
%c${`Reactive \`$state(...)\` proxies and the values they proxy have different identities. Because of this, comparisons with \`${values.operator}\` will produce unexpected results`}
https://svelte.dev/e/${"state_proxy_equality_mismatch"}`,
        bold,
        normal
      );
    } else {
      console.warn(`https://svelte.dev/e/${"state_proxy_equality_mismatch"}`);
    }
  }
  function svelte_boundary_reset_noop(values) {
    if (dev_fallback_default) {
      console.warn(
        `%c[svelte] ${"svelte_boundary_reset_noop"}
%c${`A \`<svelte:boundary>\` \`reset\` function only resets the boundary the first time it is called`}
https://svelte.dev/e/${"svelte_boundary_reset_noop"}`,
        bold,
        normal
      );
    } else {
      console.warn(`https://svelte.dev/e/${"svelte_boundary_reset_noop"}`);
    }
  }

  // ../../node_modules/svelte/src/internal/flags/index.js
  var async_mode_flag = false;
  var legacy_mode_flag = false;
  var tracing_mode_flag = false;
  var custom_renderers_flag = false;
  function enable_legacy_mode_flag() {
    legacy_mode_flag = true;
  }

  // ../../node_modules/svelte/src/constants.js
  var EACH_ITEM_REACTIVE = 1;
  var EACH_INDEX_REACTIVE = 1 << 1;
  var EACH_IS_CONTROLLED = 1 << 2;
  var EACH_IS_ANIMATED = 1 << 3;
  var EACH_ITEM_IMMUTABLE = 1 << 4;
  var PROPS_IS_IMMUTABLE = 1;
  var PROPS_IS_RUNES = 1 << 1;
  var PROPS_IS_UPDATED = 1 << 2;
  var PROPS_IS_BINDABLE = 1 << 3;
  var PROPS_IS_LAZY_INITIAL = 1 << 4;
  var TRANSITION_OUT = 1 << 1;
  var TRANSITION_GLOBAL = 1 << 2;
  var TEMPLATE_FRAGMENT = 1;
  var TEMPLATE_USE_SVG = 1 << 2;
  var TEMPLATE_USE_MATHML = 1 << 3;
  var HYDRATION_START = "[";
  var HYDRATION_START_ELSE = "[!";
  var HYDRATION_START_FAILED = "[?";
  var HYDRATION_END = "]";
  var HYDRATION_ERROR = {};
  var ELEMENT_PRESERVE_ATTRIBUTE_CASE = 1 << 1;
  var ELEMENT_IS_INPUT = 1 << 2;
  var UNINITIALIZED = /* @__PURE__ */ Symbol("uninitialized");
  var FILENAME = /* @__PURE__ */ Symbol("filename");
  var NAMESPACE_HTML = "http://www.w3.org/1999/xhtml";

  // ../../node_modules/svelte/src/internal/client/dom/task.js
  var micro_tasks = [];
  function run_micro_tasks() {
    var tasks = micro_tasks;
    micro_tasks = [];
    run_all(tasks);
  }
  function queue_micro_task(fn) {
    if (micro_tasks.length === 0 && !is_flushing_sync) {
      var tasks = micro_tasks;
      queueMicrotask(() => {
        if (tasks === micro_tasks) run_micro_tasks();
      });
    }
    micro_tasks.push(fn);
  }
  function flush_tasks() {
    while (micro_tasks.length > 0) {
      run_micro_tasks();
    }
  }

  // ../../node_modules/svelte/src/internal/client/dom/hydration.js
  var hydrating = false;
  function set_hydrating(value) {
    hydrating = value;
  }
  var hydrating_data = false;
  function set_hydrating_data(value) {
    hydrating_data = value;
  }
  var hydrate_node;
  function set_hydrate_node(node) {
    if (node === null) {
      hydration_mismatch();
      throw HYDRATION_ERROR;
    }
    return hydrate_node = node;
  }
  function hydrate_next() {
    return set_hydrate_node(get_next_sibling(hydrate_node));
  }
  function reset(node) {
    if (!hydrating) return;
    if (get_next_sibling(hydrate_node) !== null) {
      hydration_mismatch();
      throw HYDRATION_ERROR;
    }
    hydrate_node = node;
  }
  function next(count = 1) {
    if (hydrating) {
      var i = count;
      var node = hydrate_node;
      while (i--) {
        node = /** @type {TemplateNode} */
        get_next_sibling(node);
      }
      hydrate_node = node;
    }
  }
  function skip_nodes(remove = true) {
    var depth2 = 0;
    var node = hydrate_node;
    while (true) {
      if (node_type(node) === COMMENT_NODE) {
        var data = get_node_value(node) ?? "";
        if (data === HYDRATION_END) {
          if (depth2 === 0) return node;
          depth2 -= 1;
        } else if (data === HYDRATION_START || data === HYDRATION_START_ELSE || // "[?" followed by the serialized error, for failed boundaries
        data.startsWith(HYDRATION_START_FAILED) || // "[1", "[2", etc. for if blocks
        data[0] === "[" && !isNaN(Number(data.slice(1)))) {
          depth2 += 1;
        }
      }
      var next2 = (
        /** @type {TemplateNode} */
        get_next_sibling(node)
      );
      if (remove) remove_node(node);
      node = next2;
    }
  }
  function read_hydration_instruction(node) {
    if (!node || node_type(node) !== COMMENT_NODE) {
      hydration_mismatch();
      throw HYDRATION_ERROR;
    }
    return get_node_value(node) ?? "";
  }

  // ../../node_modules/svelte/src/internal/shared/dev.js
  function get_error(label) {
    const error = new Error();
    const stack2 = get_stack();
    if (stack2.length === 0) {
      return null;
    }
    stack2.unshift("\n");
    define_property(error, "stack", {
      value: stack2.join("\n")
    });
    define_property(error, "name", {
      value: label
    });
    return (
      /** @type {Error & { stack: string }} */
      error
    );
  }
  function get_stack() {
    const limit = Error.stackTraceLimit;
    Error.stackTraceLimit = Infinity;
    const stack2 = new Error().stack;
    Error.stackTraceLimit = limit;
    if (!stack2) return [];
    const lines = stack2.split("\n");
    const new_lines = [];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const posixified = line.replaceAll("\\", "/");
      if (line.trim() === "Error") {
        continue;
      }
      if (line.includes("validate_each_keys")) {
        return [];
      }
      if (posixified.includes("svelte/src/internal") || posixified.includes("node_modules/.vite")) {
        continue;
      }
      new_lines.push(line);
    }
    return new_lines;
  }
  function invariant(condition, message) {
    if (!dev_fallback_default) {
      throw new Error("invariant(...) was not guarded by if (DEV)");
    }
    if (!condition) invariant_violation({ message });
  }

  // ../../node_modules/svelte/src/internal/client/proxy.js
  var regex_is_valid_identifier = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
  function observed_value(source2) {
    var entry = is_destroying_effect && !is_eager && source2.wv <= teardown_version ? teardown_context?.reverted_values.get(source2) : void 0;
    return (entry ?? batch_values?.get(source2) ?? source2).v;
  }
  function proxy(value) {
    if (typeof value !== "object" || value === null || STATE_SYMBOL in value || COMPONENT_SYMBOL in value) {
      return value;
    }
    const prototype = get_prototype_of(value);
    if (prototype !== object_prototype && prototype !== array_prototype) {
      return value;
    }
    var sources = /* @__PURE__ */ new Map();
    var is_proxied_array = is_array(value);
    var version = state(0);
    var stack2 = dev_fallback_default && tracing_mode_flag ? get_error("created at") : null;
    var parent_version = update_version;
    var with_parent = (fn) => {
      if (update_version === parent_version) {
        return fn();
      }
      var reaction = active_reaction;
      var version2 = update_version;
      set_active_reaction(null);
      set_update_version(parent_version);
      var result = fn();
      set_active_reaction(reaction);
      set_update_version(version2);
      return result;
    };
    var target = (
      /** @type {any} */
      value
    );
    if (is_proxied_array) {
      sources.set("length", state(
        /** @type {any[]} */
        value.length,
        stack2
      ));
      if (dev_fallback_default) {
        target = inspectable_array(target);
      }
    }
    var path = "";
    let updating = false;
    function update_path(new_path) {
      if (updating) return;
      updating = true;
      path = new_path;
      tag(version, `${path} version`);
      for (const [prop2, source2] of sources) {
        tag(source2, get_label(path, prop2));
      }
      updating = false;
    }
    var initial_source = (prop2, descriptor) => with_parent(() => {
      var value2 = descriptor?.writable ? descriptor.value : UNINITIALIZED;
      var s = state(value2, stack2);
      try {
        s.v = proxy(value2);
      } catch {
      }
      if (dev_fallback_default) {
        tag(s, get_label(path, prop2));
      }
      return s;
    });
    return new Proxy(target, {
      defineProperty(_, prop2, descriptor) {
        if (!("value" in descriptor) || descriptor.configurable === false || descriptor.enumerable === false || descriptor.writable === false) {
          state_descriptors_fixed();
        }
        check_mutation(version);
        var s = sources.get(prop2);
        if (s === void 0) {
          with_parent(() => {
            var s2 = state(descriptor.value, stack2);
            sources.set(prop2, s2);
            if (dev_fallback_default && typeof prop2 === "string") {
              tag(s2, get_label(path, prop2));
            }
            return s2;
          });
        } else {
          unchecked_set(s, descriptor.value, true);
        }
        return true;
      },
      deleteProperty(target2, prop2) {
        check_mutation(version);
        var s = sources.get(prop2);
        if (s === void 0) {
          var descriptor = get_descriptor(target2, prop2);
          if (descriptor === void 0) return true;
          s = initial_source(prop2, descriptor);
          sources.set(prop2, s);
        } else if (batch_value(s) === UNINITIALIZED) {
          if (is_destroying_effect) teardown_write(s, version);
          return true;
        }
        unchecked_set(s, UNINITIALIZED);
        unchecked_increment(version);
        return true;
      },
      get(target2, prop2, receiver) {
        if (prop2 === STATE_SYMBOL) {
          return value;
        }
        if (dev_fallback_default && prop2 === PROXY_PATH_SYMBOL) {
          return update_path;
        }
        var s = sources.get(prop2);
        if (s === void 0) {
          var exists = prop2 in target2;
          var descriptor = exists ? get_descriptor(target2, prop2) : void 0;
          if (!exists || descriptor?.writable || !descriptor && active_reaction !== null) {
            s = with_parent(() => {
              var p = descriptor ? proxy(target2[prop2]) : UNINITIALIZED;
              var s2 = state(p, stack2);
              if (dev_fallback_default) {
                tag(s2, get_label(path, prop2));
              }
              return s2;
            });
            sources.set(prop2, s);
          }
        }
        if (s !== void 0) {
          var v = get(s);
          if (v !== UNINITIALIZED) return v;
          return Reflect.get(
            dev_fallback_default && is_proxied_array ? inspectable_prototype : prototype,
            prop2,
            receiver
          );
        }
        return Reflect.get(target2, prop2, receiver);
      },
      getOwnPropertyDescriptor(target2, prop2) {
        this.has?.(target2, prop2);
        var descriptor = Reflect.getOwnPropertyDescriptor(target2, prop2);
        var s = sources.get(prop2);
        if (s === void 0 && descriptor === void 0 && active_reaction !== null) {
          s = initial_source(prop2, descriptor);
          sources.set(prop2, s);
        }
        if (s !== void 0) {
          var value2 = get(s);
          if (value2 === UNINITIALIZED) {
            return void 0;
          }
          if (descriptor && "value" in descriptor) {
            descriptor.value = value2;
          } else {
            return {
              enumerable: true,
              configurable: true,
              value: value2,
              writable: true
            };
          }
        }
        return descriptor;
      },
      has(target2, prop2) {
        if (prop2 === STATE_SYMBOL) {
          return true;
        }
        var s = sources.get(prop2);
        var has = s === void 0 && Reflect.has(target2, prop2);
        if (s !== void 0 || (active_effect !== null || active_reaction !== null) && (!has || get_descriptor(target2, prop2)?.writable)) {
          if (s === void 0) {
            s = with_parent(() => {
              var p = has ? proxy(target2[prop2]) : UNINITIALIZED;
              var s2 = state(p, stack2);
              if (dev_fallback_default) {
                tag(s2, get_label(path, prop2));
              }
              return s2;
            });
            sources.set(prop2, s);
          }
          var value2 = get(s);
          return value2 !== UNINITIALIZED || prop2 in prototype;
        }
        return has;
      },
      set(target2, prop2, value2, receiver) {
        check_mutation(version);
        var s = sources.get(prop2);
        var descriptor = get_descriptor(target2, prop2);
        var has = s === void 0 ? descriptor !== void 0 : batch_value(s) !== UNINITIALIZED;
        if (!has && descriptor === void 0 && prop2 in target2) {
          var inherited = get_descriptor(prototype, prop2) ?? get_descriptor(object_prototype, prop2);
          if (!inherited?.writable || !is_extensible(target2)) return true;
        }
        if (is_proxied_array && prop2 === "length") {
          for (var i = value2; i < batch_value(
            /** @type {Source<number>} */
            s
          ); i += 1) {
            var other_s = sources.get(i + "");
            if (other_s === void 0 && i in target2) {
              other_s = initial_source(i + "", get_descriptor(target2, i));
              sources.set(i + "", other_s);
            }
            if (other_s !== void 0) {
              unchecked_set(other_s, UNINITIALIZED);
            }
          }
        }
        if (s === void 0) {
          if (!has || descriptor?.writable) {
            s = initial_source(prop2, descriptor);
            unchecked_set(s, proxy(value2));
            sources.set(prop2, s);
          }
        } else {
          var p = with_parent(() => proxy(value2));
          unchecked_set(s, p);
        }
        if (descriptor?.set) {
          descriptor.set.call(receiver, value2);
        }
        if (!has) {
          if (is_proxied_array && typeof prop2 === "string" && is_array_index(prop2)) {
            var ls = (
              /** @type {Source<number>} */
              sources.get("length")
            );
            var n = Number(prop2);
            if (n >= batch_value(ls)) {
              unchecked_set(ls, n + 1);
            }
          }
          unchecked_increment(version);
        }
        return true;
      },
      ownKeys(target2) {
        get(version);
        var own_keys = Reflect.ownKeys(target2).filter((key3) => {
          var source3 = sources.get(key3);
          return source3 === void 0 || observed_value(source3) !== UNINITIALIZED;
        });
        for (var [key2, source2] of sources) {
          if (observed_value(source2) !== UNINITIALIZED && !has_own_property.call(target2, key2)) {
            own_keys.push(key2);
          }
        }
        return own_keys;
      },
      setPrototypeOf() {
        state_prototype_fixed();
      }
    });
  }
  function is_array_index(key2) {
    var index2 = +key2 >>> 0;
    return index2 !== 4294967295 && String(index2) === key2;
  }
  function get_label(path, prop2) {
    if (typeof prop2 === "symbol") return `${path}[Symbol(${prop2.description ?? ""})]`;
    if (regex_is_valid_identifier.test(prop2)) return `${path}.${prop2}`;
    return /^\d+$/.test(prop2) ? `${path}[${prop2}]` : `${path}['${prop2}']`;
  }
  function get_proxied_value(value) {
    try {
      if (value !== null && typeof value === "object" && STATE_SYMBOL in value) {
        return value[STATE_SYMBOL];
      }
    } catch {
    }
    return value;
  }
  function is(a, b) {
    return Object.is(get_proxied_value(a), get_proxied_value(b));
  }
  var inspectable_prototype = dev_fallback_default ? inspectable_array(array_prototype) : array_prototype;
  var ARRAY_MUTATING_METHODS = /* @__PURE__ */ new Set([
    "copyWithin",
    "fill",
    "pop",
    "push",
    "reverse",
    "shift",
    "sort",
    "splice",
    "unshift"
  ]);
  function inspectable_array(array) {
    return new Proxy(array, {
      get(target, prop2, receiver) {
        var value = Reflect.get(target, prop2, receiver);
        if (!ARRAY_MUTATING_METHODS.has(
          /** @type {string} */
          prop2
        )) {
          return value;
        }
        return function(...args) {
          defer_eager_effects();
          try {
            return value.apply(this, args);
          } finally {
            flush_deferred_eager_effects();
          }
        };
      }
    });
  }

  // ../../node_modules/svelte/src/internal/client/dev/equality.js
  function init_array_prototype_warnings() {
    const array_prototype2 = Array.prototype;
    const cleanup = Array.__svelte_cleanup;
    if (cleanup) {
      cleanup();
    }
    const { indexOf, lastIndexOf, includes: includes2 } = array_prototype2;
    array_prototype2.indexOf = function(item, from_index) {
      const index2 = indexOf.call(this, item, from_index);
      if (index2 === -1) {
        for (let i = from_index ?? 0; i < this.length; i += 1) {
          if (get_proxied_value(this[i]) === item) {
            state_proxy_equality_mismatch({ operator: "array.indexOf(...)" });
            break;
          }
        }
      }
      return index2;
    };
    array_prototype2.lastIndexOf = function(item, from_index) {
      const index2 = lastIndexOf.call(this, item, from_index ?? this.length - 1);
      if (index2 === -1) {
        for (let i = 0; i <= (from_index ?? this.length - 1); i += 1) {
          if (get_proxied_value(this[i]) === item) {
            state_proxy_equality_mismatch({ operator: "array.lastIndexOf(...)" });
            break;
          }
        }
      }
      return index2;
    };
    array_prototype2.includes = function(item, from_index) {
      const has = includes2.call(this, item, from_index);
      if (!has) {
        for (let i = 0; i < this.length; i += 1) {
          if (get_proxied_value(this[i]) === item) {
            state_proxy_equality_mismatch({ operator: "array.includes(...)" });
            break;
          }
        }
      }
      return has;
    };
    Array.__svelte_cleanup = () => {
      array_prototype2.indexOf = indexOf;
      array_prototype2.lastIndexOf = lastIndexOf;
      array_prototype2.includes = includes2;
    };
  }

  // ../../node_modules/svelte/src/internal/client/custom-renderer/state.js
  var current_renderer = null;
  function set_renderer(value) {
    current_renderer = value;
  }
  var depth = 0;
  var suspended_hydration_at = [];
  function push_renderer(value) {
    var previous = current_renderer;
    current_renderer = value;
    depth += 1;
    if (hydrating && value !== null) {
      set_hydrating(false);
      suspended_hydration_at.push(depth);
    }
    return previous;
  }
  function pop_renderer(previous) {
    if (suspended_hydration_at[suspended_hydration_at.length - 1] === depth) {
      suspended_hydration_at.pop();
      set_hydrating(true);
    }
    depth -= 1;
    current_renderer = previous;
  }

  // ../../node_modules/svelte/src/internal/client/dom/operations.js
  var $window;
  var $document;
  var is_firefox;
  var first_child_getter = invalid_bundler_config;
  var next_sibling_getter = invalid_bundler_config;
  function init_operations() {
    if ($window !== void 0) {
      return;
    }
    $window = window;
    $document = document;
    var element_prototype = Element.prototype;
    var node_prototype = Node.prototype;
    var text_prototype = Text.prototype;
    first_child_getter = get_descriptor(node_prototype, "firstChild").get;
    next_sibling_getter = get_descriptor(node_prototype, "nextSibling").get;
    if (is_extensible(element_prototype)) {
      element_prototype[CLASS_CACHE] = void 0;
      element_prototype[ATTRIBUTES_CACHE] = null;
      element_prototype[STYLE_CACHE] = void 0;
      element_prototype.__e = void 0;
    }
    if (is_extensible(text_prototype)) {
      text_prototype[TEXT_CACHE] = void 0;
    }
    if (dev_fallback_default) {
      is_firefox = /Firefox/.test(navigator.userAgent);
      define_property(element_prototype, "__svelte_meta", {
        value: null,
        enumerable: false,
        writable: true,
        configurable: true
      });
      init_array_prototype_warnings();
    }
  }
  function create_text(value) {
    if (current_renderer) return (
      /** @type {Text} */
      current_renderer.createText(value)
    );
    return document.createTextNode(value);
  }
  function create_hydration_text() {
    if (current_renderer) return (
      /** @type {Text} */
      current_renderer.createText("")
    );
    return document.createTextNode("");
  }
  function create_anchor() {
    if (current_renderer) return (
      /** @type {Text} */
      current_renderer.createComment("")
    );
    return document.createTextNode("");
  }
  // @__NO_SIDE_EFFECTS__
  function get_first_child(node) {
    if (current_renderer)
      return (
        /** @type {TemplateNode | null} */
        current_renderer.getFirstChild(node)
      );
    return (
      /** @type {TemplateNode | null} */
      first_child_getter.call(node)
    );
  }
  // @__NO_SIDE_EFFECTS__
  function get_next_sibling(node) {
    if (current_renderer)
      return (
        /** @type {TemplateNode | null} */
        current_renderer.getNextSibling(node)
      );
    return (
      /** @type {TemplateNode | null} */
      next_sibling_getter.call(node)
    );
  }
  function child(node, is_text) {
    if (!hydrating) {
      return /* @__PURE__ */ get_first_child(node);
    }
    var child2 = /* @__PURE__ */ get_first_child(hydrate_node);
    if (child2 === null) {
      child2 = /** @type {TemplateNode} */
      append_child(hydrate_node, create_hydration_text());
    } else if (is_text && node_type(child2) !== TEXT_NODE) {
      var text2 = create_hydration_text();
      insert_before(child2, text2);
      set_hydrate_node(text2);
      return text2;
    }
    if (is_text) {
      merge_text_nodes(
        /** @type {Text} */
        child2
      );
    }
    set_hydrate_node(child2);
    return child2;
  }
  function first_child(node, is_text = false) {
    if (!hydrating) {
      var first = /* @__PURE__ */ get_first_child(node);
      if (is_comment(first) && get_node_value(first) === "") return /* @__PURE__ */ get_next_sibling(first);
      return first;
    }
    if (is_text) {
      if (node_type(hydrate_node) !== TEXT_NODE) {
        var text2 = create_hydration_text();
        if (hydrate_node) insert_before(hydrate_node, text2);
        set_hydrate_node(text2);
        return text2;
      }
      merge_text_nodes(
        /** @type {Text} */
        hydrate_node
      );
    }
    return hydrate_node;
  }
  function only_child(node, is_text = false) {
    if (!hydrating) {
      return /* @__PURE__ */ get_first_child(node);
    }
    var first = child(node, is_text);
    reset(node);
    return first;
  }
  function sibling(node, count = 1, is_text = false) {
    let next_sibling = hydrating ? hydrate_node : node;
    var last_sibling;
    while (count--) {
      last_sibling = next_sibling;
      next_sibling = /** @type {TemplateNode} */
      /* @__PURE__ */ get_next_sibling(next_sibling);
    }
    if (!hydrating) {
      return next_sibling;
    }
    if (is_text) {
      if (node_type(next_sibling) !== TEXT_NODE) {
        var text2 = create_hydration_text();
        if (next_sibling === null) {
          if (last_sibling) insert_after(last_sibling, text2);
        } else {
          insert_before(next_sibling, text2);
        }
        set_hydrate_node(text2);
        return text2;
      }
      merge_text_nodes(
        /** @type {Text} */
        next_sibling
      );
    }
    set_hydrate_node(next_sibling);
    return next_sibling;
  }
  function clear_text_content(node) {
    if (current_renderer) {
      var child2 = current_renderer.getFirstChild(node);
      while (child2 !== null) {
        var next2 = current_renderer.getNextSibling(child2);
        current_renderer.remove(child2);
        child2 = next2;
      }
      return;
    }
    node.textContent = "";
  }
  function should_defer_append() {
    if (!async_mode_flag && eager_block_writes === null) return false;
    var flags2 = (
      /** @type {Effect} */
      active_effect.f
    );
    return (flags2 & REACTION_RAN) !== 0;
  }
  function create_element(tag2, namespace, is2) {
    if (current_renderer) {
      return current_renderer.createElement(tag2);
    }
    if (namespace == null || namespace === NAMESPACE_HTML) {
      return (
        /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
        is2 ? document.createElement(tag2, { is: is2 }) : document.createElement(tag2)
      );
    }
    return (
      /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
      is2 ? document.createElementNS(namespace, tag2, { is: is2 }) : document.createElementNS(namespace, tag2)
    );
  }
  function create_fragment() {
    if (current_renderer) return (
      /** @type {DocumentFragment} */
      current_renderer.createFragment()
    );
    return document.createDocumentFragment();
  }
  function create_comment(data = "") {
    if (current_renderer) return (
      /** @type {Comment} */
      current_renderer.createComment(data)
    );
    return document.createComment(data);
  }
  function set_attribute(element2, key2, value = "") {
    if (current_renderer) {
      current_renderer.setAttribute(element2, key2, value);
      return;
    }
    if (key2.startsWith("xlink:")) {
      element2.setAttributeNS("http://www.w3.org/1999/xlink", key2, value);
      return;
    }
    return element2.setAttribute(key2, value);
  }
  function merge_text_nodes(text2) {
    if (current_renderer) return;
    if (
      /** @type {string} */
      text2.nodeValue.length < 65536
    ) {
      return;
    }
    let next2 = text2.nextSibling;
    while (next2 !== null && node_type(next2) === TEXT_NODE) {
      next2.remove();
      text2.nodeValue += /** @type {string} */
      next2.nodeValue;
      next2 = text2.nextSibling;
    }
  }
  function is_comment(node) {
    if (current_renderer) return !!node && node_type(node) === COMMENT_NODE;
    return node instanceof Comment;
  }
  function node_type(node) {
    if (node == null) return void 0;
    if (current_renderer) {
      const type = current_renderer.getNodeType(node);
      return CUSTOM_RENDERER_NODE_TYPE_MAP[type];
    }
    return node.nodeType;
  }
  function node_name(node) {
    if (current_renderer) {
      return "";
    }
    return node.nodeName;
  }
  function get_last_child(node) {
    if (current_renderer)
      return (
        /** @type {TemplateNode | null} */
        current_renderer.getLastChild(node)
      );
    return (
      /** @type {TemplateNode | null} */
      node.lastChild
    );
  }
  function get_parent_node(node) {
    if (current_renderer)
      return (
        /** @type {TemplateNode | null} */
        current_renderer.getParent(node)
      );
    return (
      /** @type {TemplateNode | null} */
      node.parentNode
    );
  }
  function append_child(parent, child2) {
    if (current_renderer) {
      current_renderer.insert(parent, child2, null);
      return child2;
    }
    return parent.appendChild(child2);
  }
  function insert_before(ref_node, new_node) {
    if (current_renderer) {
      var parent = current_renderer.getParent(ref_node);
      current_renderer.insert(parent, new_node, ref_node);
      return;
    }
    ref_node.before(new_node);
  }
  function insert_after(ref_node, new_node) {
    if (current_renderer) {
      var parent = current_renderer.getParent(ref_node);
      var next2 = current_renderer.getNextSibling(ref_node);
      current_renderer.insert(parent, new_node, next2);
      return;
    }
    ref_node.after(new_node);
  }
  function remove_node(node) {
    if (current_renderer) {
      current_renderer.remove(node);
      return;
    }
    node.remove();
  }
  function remove_child(parent, child2) {
    if (current_renderer) {
      current_renderer.remove(child2);
      return child2;
    }
    return (
      /** @type {ChildNode} */
      parent.removeChild(child2)
    );
  }
  function set_text_content(node, value) {
    if (current_renderer) {
      custom_renderer_unsupported_operation({ operation: "textContent" });
    }
    node.textContent = value;
  }
  function set_node_value(node, value) {
    if (current_renderer) {
      current_renderer.setText(node, value);
      return;
    }
    node.nodeValue = value;
  }
  function get_node_value(node) {
    if (current_renderer) return current_renderer.getText(node);
    return node.nodeValue;
  }
  function set_renderer_property(renderer, element2, name, value) {
    if (value == null) {
      renderer.removeAttribute(element2, name);
    } else {
      renderer.setAttribute(element2, name, value);
    }
  }
  function set_element_value(element2, value) {
    if (current_renderer) {
      set_renderer_property(current_renderer, element2, "value", value);
      return;
    }
    element2.value = value ?? "";
  }
  function set_element_checked(element2, checked) {
    if (current_renderer) {
      set_renderer_property(current_renderer, element2, "checked", checked);
      return;
    }
    element2.checked = checked;
  }
  function get_attribute(element2, name) {
    if (current_renderer) return current_renderer.getAttribute(element2, name);
    return element2.getAttribute(name);
  }
  function remove_attribute(element2, name) {
    if (current_renderer) {
      current_renderer.removeAttribute(element2, name);
      return;
    }
    element2.removeAttribute(name);
  }
  function has_attribute(element2, name) {
    if (current_renderer) return current_renderer.hasAttribute(element2, name);
    return element2.hasAttribute(name);
  }
  function set_inner_html(element2, value) {
    if (current_renderer) {
      custom_renderer_unsupported_operation({ operation: "innerHTML" });
    }
    element2.innerHTML = value;
  }
  function import_node2(node, deep) {
    if (current_renderer) {
      custom_renderer_unsupported_operation({ operation: "importNode" });
    }
    return document.importNode(node, deep);
  }
  function add_event_listener(target, type, handler, options) {
    if (current_renderer) {
      current_renderer.addEventListener(target, type, handler, options);
      return;
    }
    target.addEventListener(type, handler, options);
  }
  function remove_event_listener(target, type, handler, options) {
    if (current_renderer) {
      current_renderer.removeEventListener(target, type, handler, options);
      return;
    }
    target.removeEventListener(type, handler, options);
  }
  function dispatch_event(target, event2) {
    if (current_renderer) {
      custom_renderer_unsupported_operation({ operation: "dispatchEvent" });
    }
    return target.dispatchEvent(event2);
  }
  function style_set_property(element2, property, value, priority) {
    element2.style.setProperty(property, value, priority);
  }
  function style_remove_property(element2, property) {
    element2.style.removeProperty(property);
  }
  function set_css_text(element2, value) {
    if (current_renderer) {
      current_renderer.setAttribute(element2, "style", value);
      return;
    }
    element2.style.cssText = value;
  }
  function class_list_toggle(element2, name, force) {
    element2.classList.toggle(name, force);
  }

  // ../../node_modules/svelte/src/internal/client/error-handling.js
  var adjustments = /* @__PURE__ */ new WeakMap();
  function handle_error(error) {
    var effect2 = active_effect;
    if (effect2 === null) {
      return error;
    }
    if (dev_fallback_default && error instanceof Error && !adjustments.has(error)) {
      adjustments.set(error, get_adjustments(error, effect2));
    }
    if ((effect2.f & REACTION_RAN) === 0 && (effect2.f & EFFECT) === 0) {
      if (dev_fallback_default && !effect2.parent && error instanceof Error) {
        apply_adjustments(error);
      }
      throw error;
    }
    invoke_error_boundary(error, effect2);
  }
  function invoke_error_boundary(error, effect2) {
    if (error === HYDRATION_ERROR) {
      throw error;
    }
    if (effect2 !== null && (effect2.f & DESTROYED) !== 0) {
      return;
    }
    while (effect2 !== null) {
      if ((effect2.f & BOUNDARY_EFFECT) !== 0 && (effect2.f & (DESTROYED | DESTROYING)) === 0) {
        if ((effect2.f & REACTION_RAN) === 0) {
          throw error;
        }
        try {
          effect2.b.error(error);
          return;
        } catch (e) {
          error = e;
        }
      }
      effect2 = effect2.parent;
    }
    if (dev_fallback_default && error instanceof Error) {
      apply_adjustments(error);
    }
    throw error;
  }
  function get_adjustments(error, effect2) {
    const message_descriptor = get_descriptor(error, "message");
    if (message_descriptor && !message_descriptor.configurable) return;
    var indent = is_firefox ? "  " : "	";
    var component_stack = `
${indent}in ${effect2.fn?.name || "<unknown>"}`;
    var context = effect2.ctx;
    while (context !== null) {
      var filename = context.function?.[FILENAME];
      if (filename) component_stack += `
${indent}in ${filename.split("/").pop()}`;
      context = context.p;
    }
    return {
      message: error.message + `
${component_stack}
`,
      stack: error.stack?.split("\n").filter((line) => !line.includes("svelte/src/internal")).join("\n")
    };
  }
  function apply_adjustments(error) {
    const adjusted = adjustments.get(error);
    if (adjusted) {
      define_property(error, "message", {
        value: adjusted.message
      });
      define_property(error, "stack", {
        value: adjusted.stack
      });
    }
  }

  // ../../node_modules/svelte/src/internal/client/reactivity/status.js
  var STATUS_MASK = ~(DIRTY | MAYBE_DIRTY);
  function set_signal_status(signal, status) {
    signal.f = signal.f & STATUS_MASK | status;
  }
  function update_derived_status(derived3) {
    if ((derived3.f & CONNECTED) !== 0 || derived3.edges === null) {
      set_signal_status(derived3, 0);
    } else {
      set_signal_status(derived3, MAYBE_DIRTY);
    }
  }

  // ../../node_modules/svelte/src/internal/client/context.js
  var component_context = null;
  function set_component_context(context) {
    component_context = context;
  }
  var dev_stack = null;
  function set_dev_stack(stack2) {
    dev_stack = stack2;
  }
  var dev_current_component_function = null;
  function set_dev_current_component_function(fn) {
    dev_current_component_function = fn;
  }
  function push(props, runes = false, fn) {
    component_context = {
      p: component_context,
      i: false,
      c: null,
      e: null,
      s: props,
      x: null,
      r: (
        /** @type {Effect} */
        active_effect
      ),
      l: legacy_mode_flag && !runes ? { s: null, u: null, $: [] } : null
    };
    if (dev_fallback_default) {
      component_context.function = fn;
      dev_current_component_function = fn;
    }
  }
  function pop(component2) {
    var context = (
      /** @type {ComponentContext} */
      component_context
    );
    var effects = context.e;
    if (effects !== null) {
      context.e = null;
      for (var fn of effects) {
        create_user_effect(fn);
      }
    }
    if (component2 !== void 0) {
      context.x = component2;
    }
    context.i = true;
    component_context = context.p;
    if (dev_fallback_default) {
      dev_current_component_function = component_context?.function ?? null;
    }
    return mark_as_component(component2);
  }
  function mark_as_component(component2 = {}) {
    define_property(component2, COMPONENT_SYMBOL, { value: true });
    return component2;
  }
  function is_runes() {
    return !legacy_mode_flag || component_context !== null && component_context.l === null;
  }

  // ../../node_modules/svelte/src/internal/client/reactivity/async.js
  function flatten(blockers, sync, async2, fn) {
    var parent = (
      /** @type {Effect} */
      active_effect
    );
    var deriveds = sync.map(is_runes() ? derived : derived_safe_equal);
    if (dev_fallback_default) {
      deriveds.forEach((d, i) => {
        d.label = sync[i].toString().replace("() => ", "").replaceAll("$.eager(() => ", "$state.eager(").replace(/\$\.get\((.+?)\)/g, (_, id) => id);
      });
    }
    if (!async_mode_flag) {
      fn(deriveds);
      return;
    }
    var pending3 = blockers.filter((b) => !b.settled);
    if (pending3.length > 0) {
      var restore = capture(hydrating || hydrating_data);
      var decrement_pending = increment_pending();
      var p = pending3.length === 1 ? pending3[0].promise : Promise.all(pending3.map((b) => b.promise));
      p.then(() => {
        if ((parent.f & DESTROYED) !== 0) {
          return;
        }
        restore(pending3[0].run.get_batch());
        try {
          run3();
        } catch (error) {
          invoke_error_boundary(error, parent);
        } finally {
          unset_context();
        }
      }).finally(decrement_pending);
    } else {
      run3();
    }
    function run3() {
      if (blockers.some((b) => b.failed)) return;
      if (async2.length === 0) {
        fn(deriveds);
        return;
      }
      var signals = async2.map((fn2) => async_expression(fn2));
      var effect2 = null;
      block(() => {
        for (var s of signals) {
          if (is_uninitialized(s)) {
            get(s);
            return;
          }
        }
        if (effect2 !== null) {
          current_batch.revalidate_branch(effect2);
        } else {
          effect2 = branch(() => {
            try {
              fn([...deriveds, ...signals]);
            } catch (error) {
              invoke_error_boundary(error, parent);
            }
          });
        }
      }, EFFECT_TRANSPARENT);
    }
  }
  function capture(hydrate_data = false) {
    var previous_effect = (
      /** @type {Effect} */
      active_effect
    );
    var previous_reaction = active_reaction;
    var previous_component_context = component_context;
    var previous_batch = (
      /** @type {Batch} */
      current_batch
    );
    var previous_renderer = custom_renderers_flag ? current_renderer : null;
    if (dev_fallback_default) {
      var previous_dev_stack = dev_stack;
    }
    return function restore(batch = previous_batch) {
      set_active_effect(previous_effect);
      set_active_reaction(previous_reaction);
      set_component_context(previous_component_context);
      set_hydrating_data(hydrate_data);
      if (custom_renderers_flag) {
        set_renderer(previous_renderer);
      }
      if (batch !== null && (previous_effect.f & DESTROYED) === 0) {
        merge_target(batch).activate();
      }
      if (dev_fallback_default) {
        set_reactivity_loss_tracker(null);
        set_dev_stack(previous_dev_stack);
      }
    };
  }
  var restored = false;
  function unset_context(deactivate_batch = true) {
    restored = false;
    set_hydrating_data(false);
    set_active_effect(null);
    set_active_reaction(null);
    set_component_context(null);
    if (custom_renderers_flag) {
      set_renderer(null);
    }
    if (deactivate_batch) current_batch?.deactivate();
    if (dev_fallback_default) {
      set_reactivity_loss_tracker(null);
      set_dev_stack(null);
    }
  }
  var current_runner = null;
  function increment_pending() {
    var effect2 = (
      /** @type {Effect} */
      active_effect
    );
    var boundary2 = effect2.b;
    var batch = merge_target(
      /** @type {Batch} */
      current_batch
    );
    batch.increment(effect2);
    boundary2?.update_effect_pending(1);
    return () => {
      boundary2?.update_effect_pending(-1);
      merge_target(batch).decrement(effect2);
    };
  }
  function merge_target(batch) {
    while (batch.merged !== null) batch = batch.merged;
    return batch;
  }

  // ../../node_modules/svelte/src/internal/client/reactivity/batch.js
  var first_batch = null;
  var last_batch = null;
  var current_batch = null;
  var processing_batch = null;
  var teardown_context = null;
  function set_teardown_context(context) {
    teardown_context = context;
  }
  function push_teardown_context(values) {
    var context = teardown_context = {
      reverted_values: new Map(teardown_context?.reverted_values),
      derived_cache: null,
      parent: teardown_context
    };
    for (const [source2, value] of values ?? []) context.reverted_values.set(source2, value);
    return context;
  }
  function teardown_write(source2, invalidate) {
    for (var context = teardown_context; context !== null; context = context.parent) {
      var values = context.reverted_values;
      if (invalidate !== void 0) {
        var previous = values.get(source2);
        if (previous === void 0 || previous.v === batch_value(source2)) continue;
        values.set(invalidate, {
          v: invalidate.v,
          wv: increment_write_version(),
          e: false,
          assigned: false
        });
      }
      values.delete(source2);
      context.derived_cache?.clear();
    }
  }
  var batch_values = null;
  function batch_value(source2) {
    return (batch_values?.get(source2) ?? source2).v;
  }
  var view_cache = null;
  var view_batch = null;
  var last_scheduled_effect = null;
  var rebases = /* @__PURE__ */ new Set();
  var pending_boundaries = /* @__PURE__ */ new Set();
  var is_flushing_sync = false;
  var collected_effects = null;
  var legacy_updates = null;
  var flush_count = 0;
  var source_stacks = /* @__PURE__ */ new Set();
  var mark_version = 0;
  function next_mark_version() {
    return ++mark_version;
  }
  var uid = 1;
  var last_processed = null;
  var traversal_version = 0;
  var active_roots_stack = [];
  var active_version_stack = [];
  function enqueue_detached_root(effect2) {
    for (let i = active_version_stack.length - 1; i >= 0; i--) {
      if (effect2.wv >= active_version_stack[i]) {
        active_roots_stack[i].push(effect2);
      }
    }
  }
  var Batch = class _Batch {
    id = uid++;
    /** True as soon as `#process` was called */
    started = false;
    linked = true;
    /** @type {Batch | null} */
    prev = null;
    /** @type {Batch | null} */
    next = null;
    /** @type {Map<Effect, ReturnType<typeof deferred<any>>> | null} */
    async_deriveds = null;
    /**
     * The current values (and their versions) of any sources that are updated in this batch,
     * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
     * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
     * the value is an error
     * @type {Map<Value, BatchValue>}
     */
    current = /* @__PURE__ */ new Map();
    /**
     * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
     * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
     * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
     * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
     * @type {Map<Value, BatchValue>}
     */
    previous = /* @__PURE__ */ new Map();
    /**
     * Results of reactions that belong to this batch rather than to the real world:
     * deriveds evaluated in this batch's view of the world with values that are not the
     * latest ones, and block/async effects that ran while this batch was processed.
     * Effect records become global state when the batch commits (see `promote_record`)
     * @type {Map<Reaction, BatchRecord> | null}
     */
    records = null;
    /**
     * Earlier batches whose changes are part of this batch's view of the world, because
     * they intersect with it (this batch will be merged into them, see `#merge`)
     * @type {Batch[]}
     */
    folded = [];
    /**
     * When the batch is committed (and the DOM is updated), we need to remove old branches
     * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
     * Each callback maps to the writes that apply in the teardowns it causes, if it was added
     * while block effects re-ran eagerly (see `eager_block_writes`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
     */
    #commit_callbacks = null;
    /**
     * If a fork is discarded, we need to destroy any effects that are no longer needed
     * (see `#commit_callbacks`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
     */
    #discard_callbacks = null;
    /**
     * Async effects that are currently in flight
     * @type {Map<Effect, number> | null}
     */
    #pending = null;
    /**
     * Effects whose async work settled, waiting to be removed from `#pending`
     * when this batch starts processing (so another batch flushing first doesn't
     * treat this batch's boundary work as rendered before it flushes)
     * @type {Effect[]}
     */
    #decremented = [];
    /**
     * A deferred that resolves when the batch is committed, used with `settled()`
     * TODO replace with Promise.withResolvers once supported widely enough
     * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
     */
    #deferred = null;
    /**
     * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
     * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
     * was deferred because it has pending work (see `#defer_effects`)
     * @type {Map<Effect, number> | null}
     */
    #unprocessed = null;
    /**
     * Effects that were scheduled in this batch but not yet 'resolved' into the
     * root effects that need to be flushed. Resolving — the upwards traversal that
     * stamps ancestor branches/roots with the pass's `traversal_version` (see `#resolve`) —
     * is deferred until the batch is processed.
     * May contain duplicates — deduplication happens during resolving
     * @type {Effect[]}
     */
    #scheduled = [];
    /**
     * Branches that still exist, but will be destroyed when this batch
     * is committed — we skip over these during `#process`
     * @type {Set<Effect> | null}
     */
    #skipped_branches = null;
    /**
     * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
     * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
     * @type {Set<Effect> | null}
     */
    #unskipped_branches = null;
    is_fork = false;
    /**
     * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
     * continues as part of that one
     * @type {Batch | null}
     */
    merged = null;
    /**
     * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
     * Requests belong to this batch because a synchronous derived can abort outside traversal,
     * before an unrelated batch is processed (e.g. a fork being committed).
     * @type {Set<Batch> | null}
     */
    merge_requests = null;
    #committed = false;
    #decrement_queued = false;
    constructor() {
      if (last_batch === null) {
        first_batch = last_batch = this;
      } else {
        last_batch.next = this;
        this.prev = last_batch;
      }
      last_batch = this;
    }
    #is_deferred() {
      if (!async_mode_flag) return false;
      if (this.is_fork) return true;
      if (this.#pending !== null) {
        for (const effect2 of this.#pending.keys()) {
          if (this.is_blocked_by(effect2)) {
            return true;
          }
        }
      }
      return false;
    }
    /**
     * Whether `effect` is a branch that this batch skips, that only exists offscreen for other batches,
     * or that a batch whose writes are part of this batch's view skips (unless this batch selected it)
     * @param {Effect} effect
     */
    #skips(effect2) {
      if (this.#skipped_branches?.has(effect2)) return true;
      if (this.#unskipped_branches?.has(effect2)) return false;
      if ((effect2.f & EFFECT_OFFSCREEN) !== 0) return true;
      for (var i = this.folded.length - 1; i >= 0; i--) {
        var batch = this.folded[i];
        if (batch.#skipped_branches?.has(effect2)) return true;
        if (batch.#unskipped_branches?.has(effect2)) return false;
      }
      return false;
    }
    /**
     * Whether `effect` is inside a branch that this batch skips, i.e. doesn't exist in its view of the world
     * @param {Effect} effect
     */
    is_skipped(effect2) {
      for (var e = (
        /** @type {Effect | null} */
        effect2
      ); e !== null; e = e.parent) {
        if (this.#skips(e)) return true;
      }
      return false;
    }
    /**
     * Whether async work in `effect` holds up this batch — or, with `root`, the boundary whose content `root` is.
     * It doesn't if the effect is inside a branch that this batch skips (the branch is going to be destroyed),
     * or inside a boundary that is pending (which shows its pending snippet in the meantime).
     * Unlike a skipped branch, the content of a pending boundary does exist in the view of the batch: its
     * effects are still re-validated (see `#revalidate`), they just don't keep the batch from committing
     * @param {Effect} effect
     * @param {Effect | null} [root]
     */
    is_blocked_by(effect2, root17 = null) {
      if (!async_mode_flag) return false;
      for (var e = (
        /** @type {Effect | null} */
        effect2
      ); e !== null && e !== root17; e = e.parent) {
        if (this.#skips(e)) return false;
        if ((e.f & (BOUNDARY_EFFECT | DESTROYED)) === BOUNDARY_EFFECT && /** @type {Boundary} */
        e.b.is_pending) {
          return false;
        }
      }
      return e === root17;
    }
    /**
     * Whether `root` (a boundary's `#main_effect`) exists and has no blocking pending async work in this batch's view
     * @param {Effect} root
     */
    is_boundary_ready(root17) {
      if (!async_mode_flag) return true;
      for (var e = (
        /** @type {Effect | null} */
        root17
      ); e !== null; e = e.parent) {
        if ((e.f & (INERT | DESTROYED)) !== 0 || this.#skips(e)) return false;
      }
      for (var b = first_batch; b !== null; b = b.next) {
        if (b !== this && !b.#committed || b.#pending === null) continue;
        for (const effect2 of b.#pending.keys()) {
          if (this.is_blocked_by(effect2, root17)) {
            return false;
          }
        }
      }
      return true;
    }
    /**
     * @param {Effect} effect
     */
    skip_effect(effect2) {
      (this.#skipped_branches ??= /* @__PURE__ */ new Set()).add(effect2);
      this.#unskipped_branches?.delete(effect2);
    }
    /**
     * @param {Effect} effect
     */
    unskip_effect(effect2) {
      if (this.#skipped_branches?.delete(effect2) || !this.#unskipped_branches?.has(effect2) && ((effect2.f & EFFECT_OFFSCREEN) !== 0 || async_mode_flag && this.folded.some((batch) => batch.#skipped_branches?.has(effect2)))) {
        this.revalidate_branch(effect2);
      }
      (this.#unskipped_branches ??= /* @__PURE__ */ new Set()).add(effect2);
    }
    /**
     * Sync mode only (remove once non-async mode is removed)
     */
    get has_skipped_branches() {
      return this.#skipped_branches !== null && this.#skipped_branches.size > 0;
    }
    /**
     * Like `unskip_effect`, for a branch that was just created offscreen while this batch is processed.
     * Its effects ran in this batch's view of the world when they were created, so there's nothing to re-validate
     * TODO can we skip revalidation in `unskip_effect` in more cases, by detecting whether things changed
     * inside a branch while it was skipped?
     * @param {Effect} effect
     */
    unskip_new_effect(effect2) {
      (this.#unskipped_branches ??= /* @__PURE__ */ new Set()).add(effect2);
    }
    /**
     * @param {Effect} effect
     */
    revalidate_branch(effect2) {
      for (var e = effect2.first; e !== null; e = e.next) {
        var flags2 = e.f;
        if ((flags2 & (DESTROYED | INERT)) === 0 && !this.#skips(e)) {
          if ((flags2 & (BRANCH_EFFECT | ROOT_EFFECT | EAGER_EFFECT)) === 0 && e.fn !== null) {
            this.schedule(e, MAYBE_DIRTY);
          }
          this.revalidate_branch(e);
        }
      }
    }
    /**
     * Convert the effects that were scheduled in this batch into the root effects
     * that need to be traversed, stamping the path to each effect with `version`
     * (in `wv` on ancestor branches/roots) so that the traversal can find them.
     * Because stamps are scoped to a single traversal pass, skipped, detached,
     * inert, or erroring branches can never leak markers to later passes.
     * @param {number} version
     * @returns {Effect[]}
     */
    #resolve(version) {
      var roots = [];
      for (const effect2 of this.#scheduled) {
        if ((effect2.f & (DESTROYED | INERT)) !== 0 || (effect2.f & (DIRTY | MAYBE_DIRTY)) === 0) {
          continue;
        }
        var e = effect2;
        var covered = false;
        while (e.parent !== null) {
          e = e.parent;
          var flags2 = e.f;
          if ((flags2 & (ROOT_EFFECT | BRANCH_EFFECT)) !== 0) {
            if (e.wv === version) {
              covered = true;
              break;
            }
            e.wv = version;
          }
        }
        if (!covered) {
          roots.push(e);
        }
      }
      this.#scheduled = [];
      return roots;
    }
    #process() {
      var batch = this;
      while (batch !== null) {
        batch = batch.#process_step();
      }
    }
    /**
     * Processes this batch and returns the batch that needs to be processed next, if any
     * @returns {Batch | null}
     */
    #process_step() {
      current_batch = processing_batch = this;
      if (this.#pending !== null && this.#decremented.length > 0) {
        for (const effect2 of this.#decremented) {
          var count = this.#pending.get(effect2) ?? 0;
          if (count <= 1) {
            this.#pending.delete(effect2);
          } else {
            this.#pending.set(effect2, count - 1);
          }
        }
        this.#decremented.length = 0;
      }
      teardown_context?.derived_cache?.clear();
      if (async_mode_flag && this.started && last_processed !== this.id) {
        this.#revalidate(this.current.keys());
      }
      this.started = true;
      last_processed = this.id;
      if (this.#unprocessed !== null) {
        for (const [e, status] of this.#unprocessed) this.#add(e, status);
        this.#unprocessed.clear();
      }
      if (dev_fallback_default) {
        for (const value of this.current.keys()) {
          source_stacks.add(value);
        }
      }
      this.activate();
      var effects = collected_effects = [];
      var render_effects = [];
      var updates = legacy_updates = [];
      var first_version = traversal_version + 1;
      while (this.#scheduled.length > 0) {
        if (flush_count++ > 1e3) {
          this.#unlink();
          infinite_loop_guard();
        }
        var version = ++traversal_version;
        var roots = this.#resolve(version);
        active_roots_stack.push(roots);
        active_version_stack.push(version);
        try {
          for (let i2 = 0; i2 < roots.length; i2++) {
            var root17 = roots[i2];
            if ((root17.f & DESTROYED) !== 0) continue;
            this.#traverse(root17, effects, render_effects, version);
          }
        } catch (e) {
          const is_deferred = this.#is_deferred();
          if (is_deferred) {
            this.#defer_effects(render_effects);
            this.#defer_effects(effects);
            this.#defer_effects(this.#scheduled);
            this.#defer_effects(updates);
          } else {
            for (const effect2 of this.#scheduled) {
              set_signal_status(effect2, 0);
            }
            for (const effect2 of updates) {
              set_signal_status(effect2, 0);
            }
          }
          this.#scheduled = [];
          for (const root18 of roots) {
            reset_branch(root18, 0);
          }
          if (!is_deferred) this.discard();
          throw e;
        } finally {
          active_roots_stack.pop();
          active_version_stack.pop();
        }
        if (this.#scheduled.length > 0) {
          for (const effect2 of render_effects) this.#scheduled.push(effect2);
          for (const effect2 of effects) this.#scheduled.push(effect2);
          render_effects.length = 0;
          effects.length = 0;
        }
      }
      current_batch = null;
      if (updates.length > 0) {
        var batch = _Batch.ensure();
        for (const e of updates) {
          if ((e.f & (DIRTY | MAYBE_DIRTY)) !== 0) batch.schedule(e, MAYBE_DIRTY);
        }
      }
      collected_effects = null;
      legacy_updates = null;
      if (this.merge_requests !== null && this.merge_requests.size > 0) {
        const sorted = Array.from(this.merge_requests, merge_target).filter((batch2) => batch2 !== this && batch2.linked && !batch2.is_fork).sort((a, b) => a.id - b.id);
        this.merge_requests.clear();
        if (sorted.length > 0) {
          this.#defer_effects(render_effects);
          this.#defer_effects(effects);
          var target = this;
          var i = sorted.length;
          while (i--) {
            var earlier = sorted[i];
            if (earlier === target) continue;
            earlier.#merge(target);
            target = earlier;
          }
          return target;
        }
      }
      if (async_mode_flag && this.#is_deferred()) {
        this.#defer_effects(render_effects);
        this.#defer_effects(effects);
        if (this.#skipped_branches !== null) {
          for (const e of this.#skipped_branches) {
            reset_branch(e, first_version);
          }
        }
        if (updates.length > 0) {
          return (
            /** @type {Batch} */
            /** @type {unknown} */
            current_batch
          );
        }
        return null;
      }
      const earlier_batch = this.#find_earlier_batch();
      if (earlier_batch) {
        this.#defer_effects(render_effects);
        this.#defer_effects(effects);
        earlier_batch.#merge(this);
        return earlier_batch;
      }
      if (async_mode_flag && pending_boundaries.size > 0) {
        for (const boundary2 of pending_boundaries) {
          if (boundary2.is_ready(this)) {
            boundary2.reveal();
            boundary2.queue_effects(effects);
          }
        }
      }
      this.#release_records(true);
      this.#run_callbacks(this.#commit_callbacks);
      var was_flushing_effects = is_flushing_effects;
      var previous_captured_writes = captured_writes;
      try {
        is_flushing_effects = true;
        var earlier_writes = flush_queued_effects(render_effects);
        if (custom_renderers_flag && before_effects !== null) {
          before_effects();
        }
        flush_queued_effects(effects, earlier_writes);
      } finally {
        is_flushing_effects = was_flushing_effects;
        captured_writes = previous_captured_writes;
      }
      this.#deferred?.resolve();
      var next_batch = (
        /** @type {Batch | null} */
        /** @type {unknown} */
        current_batch
      );
      if (!this.#pending?.size && (this.#scheduled.length === 0 || next_batch !== null)) {
        this.#unlink();
      }
      if (async_mode_flag) {
        this.commit_writes();
      }
      if (next_batch !== null) {
        if (teardown_context !== null) {
          for (const [source2, snapshot2] of teardown_context.reverted_values) {
            if (next_batch.previous.get(source2)?.wv !== snapshot2.wv) {
              teardown_context.reverted_values.delete(source2);
            }
          }
        }
      }
      return next_batch;
    }
    /**
     * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
     * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
     * of their dependencies differ from the ones they last saw (in this batch's view of the world)
     * @param {Iterable<Source>} sources
     */
    #revalidate(sources) {
      if (!async_mode_flag) return;
      var values = new Set(sources);
      var effects = /* @__PURE__ */ new Set();
      for (const value of values) {
        var reactions = value.reactions;
        if (reactions === null) continue;
        for (const reaction of reactions) {
          var flags2 = reaction.f;
          if ((flags2 & DERIVED) !== 0) {
            if ((flags2 & (DIRTY | MAYBE_DIRTY)) === 0) set_signal_status(reaction, MAYBE_DIRTY);
            values.add(
              /** @type {Derived} */
              reaction
            );
            continue;
          }
          var effect2 = (
            /** @type {Effect} */
            reaction
          );
          if (effects.has(effect2)) continue;
          effects.add(effect2);
          if ((flags2 & (EAGER_EFFECT | INERT | DESTROYED)) === 0 && // branches that this batch skips don't exist in its view of the world
          !this.is_skipped(effect2)) {
            this.schedule(effect2, MAYBE_DIRTY);
          }
        }
      }
    }
    /**
     * Traverse the effect tree, executing effects or stashing
     * them for later execution as appropriate
     * @param {Effect} root
     * @param {Effect[]} effects
     * @param {Effect[]} render_effects
     * @param {number} version
     */
    #traverse(root17, effects, render_effects, version) {
      root17.wv = version - 1;
      var effect2 = root17.first;
      while (effect2 !== null) {
        var flags2 = effect2.f;
        var is_branch = (flags2 & (BRANCH_EFFECT | ROOT_EFFECT)) !== 0;
        var is_skippable_branch = is_branch && effect2.wv < version;
        var skip = is_skippable_branch || (flags2 & (INERT | EAGER_EFFECT)) !== 0 || this.#skips(effect2);
        if (!skip && effect2.fn !== null) {
          if (is_branch) {
            if ((flags2 & ROOT_EFFECT) !== 0) {
              effect2.wv = version - 1;
            }
          } else if ((flags2 & EFFECT) !== 0) {
            effects.push(effect2);
          } else if (async_mode_flag && (flags2 & (BLOCK_EFFECT | ASYNC)) === 0 || (flags2 & EFFECT_POST_COMMIT) !== 0) {
            render_effects.push(effect2);
          } else if (is_dirty(effect2)) {
            update_effect(effect2);
          }
          var child2 = effect2.first;
          if (child2 !== null) {
            effect2 = child2;
            continue;
          }
        }
        while (effect2 !== null) {
          var next2 = effect2.next;
          if (next2 !== null) {
            effect2 = next2;
            break;
          }
          effect2 = effect2.parent;
        }
      }
    }
    #find_earlier_batch() {
      for (var batch = this.prev; batch !== null; batch = batch.prev) {
        if (!batch.is_fork && this.#intersects(batch)) return batch;
      }
      return null;
    }
    /** @param {Batch} batch */
    #intersects(batch) {
      for (const source2 of this.current.keys()) {
        if (batch.current.has(source2)) return true;
      }
      return false;
    }
    /**
     * Take over the writes of a later batch that depends on this one, because it finished first
     * or aborted one of this batch's runs.
     * Values it produced (async results, deriveds) remain valid; block effects select their
     * branches again for this batch, if needed (their selections are keyed by batch)
     * @param {Batch} batch
     */
    #merge(batch) {
      if (dev_fallback_default) {
        invariant(batch.#scheduled.length === 0, "Batch has scheduled effects");
      }
      if (batch.merge_requests !== null) {
        for (const target of batch.merge_requests) (this.merge_requests ??= /* @__PURE__ */ new Set()).add(target);
        batch.merge_requests.clear();
      }
      for (const [source2, entry] of batch.current) {
        if (!this.previous.has(source2)) {
          const previous = batch.previous.get(source2);
          if (previous) this.previous.set(source2, previous);
        }
        this.current.set(source2, entry);
      }
      if (async_mode_flag && batch.async_deriveds !== null) {
        this.async_deriveds ??= /* @__PURE__ */ new Map();
        for (const [effect2, deferred2] of batch.async_deriveds) {
          const d = this.async_deriveds.get(effect2);
          if (d && d !== deferred2) deferred2.promise.then(d.resolve, d.reject);
          this.async_deriveds.set(effect2, deferred2);
        }
      }
      for (const [reaction, record] of batch.records ?? []) {
        if ((reaction.f & BLOCK_EFFECT) === 0) {
          var replaced = this.records?.get(reaction);
          (this.records ??= /* @__PURE__ */ new Map()).set(reaction, record);
          batch.records?.delete(reaction);
          abort_record(reaction, replaced);
        }
      }
      if (async_mode_flag) batch.async_deriveds?.clear();
      if (async_mode_flag && batch.#pending !== null) {
        this.#pending ??= /* @__PURE__ */ new Map();
        for (const [effect2, count] of batch.#pending) {
          this.#pending.set(effect2, (this.#pending.get(effect2) ?? 0) + count);
        }
        batch.#pending.clear();
      }
      if (batch.#decremented.length > 0) {
        for (const effect2 of batch.#decremented) {
          this.#decremented.push(effect2);
        }
        batch.#decremented.length = 0;
      }
      if (batch.#unprocessed !== null) {
        for (const [effect2, status] of batch.#unprocessed) {
          this.#add_dirty_effect(effect2, status);
        }
        batch.#unprocessed.clear();
      }
      const discard = () => batch.discard();
      this.oncommit(discard);
      this.ondiscard(discard);
      batch.merged = this;
      batch.#unlink();
    }
    /**
     * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
     * @param {Effect} effect
     * @param {number} status DIRTY or MAYBE_DIRTY
     */
    #add_dirty_effect(effect2, status) {
      if (status === DIRTY || this.#unprocessed?.get(effect2) !== DIRTY) {
        (this.#unprocessed ??= /* @__PURE__ */ new Map()).set(effect2, status);
      }
    }
    /**
     * @param {Effect[]} effects
     */
    #defer_effects(effects) {
      for (var i = 0; i < effects.length; i += 1) {
        var effect2 = effects[i];
        var status = effect2.f & (DIRTY | MAYBE_DIRTY);
        if (status !== 0) {
          this.#add_dirty_effect(effect2, effect2.dv === null ? MAYBE_DIRTY : status);
          set_signal_status(effect2, 0);
        }
      }
    }
    /**
     * Associate a change to a given source with the current
     * batch, noting its previous and current values (and versions).
     * The source itself is only updated if this is its latest value, i.e. unless this
     * is a fork (whose writes only exist in its own view of the world) or a later batch
     * already wrote to it (e.g. because an async expression resolved in an earlier batch).
     * @param {Value} source
     * @param {any} value
     * @param {boolean} same whether the value equals the real one (it can, if this batch sees another one, see
     * `internal_set`) — in which case the source isn't updated, and the value gets the same version
     * @param {boolean} [error] whether the value is an error (thrown when read, see `runtime.js#get`)
     * @param {Effect[] | null} [updated_during_traversal]
     */
    capture(source2, value, same, error = false, updated_during_traversal = null) {
      var previous = this.previous.get(source2);
      var later = later_writer(this, source2);
      if (previous === void 0) {
        previous = later?.previous.get(source2);
        if (previous === void 0 && (source2.v !== UNINITIALIZED || (source2.f & (DERIVED | ASYNC)) === 0)) {
          previous = {
            v: source2.v,
            wv: source2.wv,
            e: (source2.f & ERROR_VALUE) !== 0,
            assigned: (source2.f & ASSIGNED) !== 0
          };
        }
        if (previous !== void 0) this.previous.set(source2, previous);
      }
      if (is_destroying_effect) {
        teardown_write(source2);
      } else if (previous !== void 0) {
        teardown_context?.reverted_values.set(source2, previous);
        teardown_context?.derived_cache?.clear();
      }
      var entry = {
        v: value,
        wv: same ? source2.wv : increment_write_version(),
        e: error,
        // a write to a derived is an assignment
        assigned: (source2.f & DERIVED) !== 0,
        async: (source2.f & ASYNC) !== 0
      };
      this.current.set(source2, entry);
      if (is_flushing_effects) {
        (captured_writes ??= /* @__PURE__ */ new Set()).add(source2);
      }
      batch_values?.set(source2, entry);
      if (same) invalidate_derived_checks();
      view_cache?.delete(
        /** @type {Derived} */
        source2
      );
      if (!this.is_fork && later !== null) later.previous.set(source2, entry);
      if (!this.is_fork && !same && later === null) {
        apply(source2, entry);
      }
      if (!same) {
        mark_version++;
        this.mark(source2, DIRTY, updated_during_traversal);
        if (dev_fallback_default && eager_effects_used && eager_effects.size > 0 && eager_effects_deferred === 0) {
          flush_eager_effects();
        }
      }
    }
    deactivate() {
      current_batch = processing_batch = view_batch = null;
      if (async_mode_flag) batch_values = view_cache = null;
    }
    flush() {
      var context = push_teardown_context(this.previous);
      try {
        this.#process();
        if (async_mode_flag && rebases.size > 0) {
          for (const batch of rebases) {
            rebases.delete(batch);
            if (batch.linked && !batch.#decrement_queued) {
              batch.#process();
            }
          }
        }
      } finally {
        flush_count = 0;
        last_scheduled_effect = null;
        collected_effects = null;
        legacy_updates = null;
        teardown_context = context.parent;
        this.deactivate();
        if (dev_fallback_default) {
          for (const source2 of source_stacks) {
            source2.updated = null;
          }
          source_stacks.clear();
        }
      }
    }
    discard() {
      this.#run_callbacks(this.#discard_callbacks);
      if (async_mode_flag && this.async_deriveds !== null) {
        for (const deferred2 of this.async_deriveds.values()) {
          deferred2.reject(OBSOLETE);
        }
      }
      this.#unlink();
      this.#deferred?.resolve();
    }
    #commit() {
      if (!async_mode_flag) return;
      for (let batch = first_batch; batch !== null; batch = batch.next) {
        if (batch === this) continue;
        var is_earlier = batch.id < this.id;
        var sources = [];
        for (const [source2, entry] of this.current) {
          var own = batch.current.get(source2);
          if (own !== void 0) {
            if (is_earlier && entry.v !== own.v && !own.async) {
              batch.current.set(source2, entry);
            } else {
              continue;
            }
          }
          sources.push(source2);
        }
        if (!batch.started || batch.current.size === 0) continue;
        var obsolete = true;
        for (const source2 of batch.current.keys()) {
          if (!this.current.has(source2)) {
            obsolete = false;
            break;
          }
        }
        if (obsolete && is_earlier) {
          batch.discard();
        } else if (sources.length > 0) {
          if (dev_fallback_default) {
            invariant(batch.#scheduled.length === 0, "Batch has scheduled effects");
          }
          batch.#revalidate(sources);
          rebases.add(batch);
        }
      }
      this.current.clear();
      this.previous.clear();
    }
    /**
     * Make this batch's writes the real world, part of every other batch's view (see `#commit`).
     * If it has pending work it stays linked, coming first from now on (see `#move_to_front`)
     */
    commit_writes() {
      if (!async_mode_flag) return;
      this.#committed = true;
      this.#commit();
      if (this.linked && this.prev !== null) this.#move_to_front();
    }
    /**
     * @param {Effect} effect
     */
    increment(effect2) {
      if (!async_mode_flag) return;
      this.#pending ??= /* @__PURE__ */ new Map();
      this.#pending.set(effect2, (this.#pending.get(effect2) ?? 0) + 1);
    }
    /**
     * @param {Effect} effect
     */
    decrement(effect2) {
      if (!async_mode_flag) return;
      this.#decremented.push(effect2);
      if (this.#decrement_queued) return;
      this.#decrement_queued = true;
      queue_micro_task(() => {
        this.#decrement_queued = false;
        if (this.linked) {
          this.flush();
        }
      });
    }
    /** @param {(batch: Batch) => void} fn */
    oncommit(fn) {
      (this.#commit_callbacks ??= /* @__PURE__ */ new Map()).set(
        fn,
        eager_block_writes?.size ? eager_block_writes : null
      );
    }
    /** @param {(batch: Batch) => void} fn */
    ondiscard(fn) {
      (this.#discard_callbacks ??= /* @__PURE__ */ new Map()).set(
        fn,
        eager_block_writes?.size ? eager_block_writes : null
      );
    }
    /**
     * Runs the commit/discard callbacks.
     * A callback that was added while block effects re-ran eagerly detaches the branches that such a run
     * deselected (see `flush_queued_effects`). The teardowns it causes see the writes that applied in the
     * run's view, like they would have during the run: of the values that the current teardown context
     * reverts, the writes of the effects that ran before the one whose writes caused the run are restored.
     * Callbacks run untracked, because a batch can commit while an effect runs (e.g. one that calls `flushSync`)
     * @param {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null} callbacks
     */
    #run_callbacks(callbacks) {
      if (callbacks === null || callbacks.size === 0) return;
      untrack(() => {
        for (const [fn, writes] of callbacks) {
          if (writes === null) {
            fn(this);
            continue;
          }
          var context = push_teardown_context();
          for (const [source2, write] of writes) {
            if (context.reverted_values.has(source2)) context.reverted_values.set(source2, write);
          }
          try {
            fn(this);
          } finally {
            teardown_context = context.parent;
          }
        }
      });
      callbacks.clear();
    }
    settled() {
      return (this.#deferred ??= deferred()).promise;
    }
    static ensure() {
      if (current_batch === null) {
        const batch = current_batch = new _Batch();
        if (processing_batch === null && !is_flushing_sync) {
          queue_micro_task(() => {
            if (!batch.started) {
              batch.flush();
            }
          });
        }
      }
      return current_batch;
    }
    /**
     * Make this the current batch, and its view of the world the active one
     */
    activate() {
      current_batch = this;
      view_batch = this;
      if (last_processed !== this.id) last_processed = null;
      if (!async_mode_flag) return;
      this.folded = [];
      if (!this.is_fork && this.prev === null && this.next === null) {
        batch_values = view_cache = null;
        return;
      }
      batch_values = new Map(this.current);
      view_cache = /* @__PURE__ */ new Map();
      for (let batch = first_batch; batch !== null; batch = batch.next) {
        if (batch === this || batch.is_fork) continue;
        if (batch.id < this.id && batch.#intersects(this)) {
          this.folded.push(batch);
        } else {
          for (const [source2, previous] of batch.previous) {
            if (!batch_values.has(source2) && ((source2.f & DERIVED) !== 0 || !source2.equals(previous.v))) {
              batch_values.set(source2, previous);
            }
          }
        }
      }
    }
    /**
     * Run in this batch's view without changing the caller's read context.
     * The current batch is left intact, just as with `ensure()` — writes and newly
     * created effects still need to be flushed after returning to the caller.
     * @template T
     * @param {() => T} fn
     * @returns {T}
     */
    with_view(fn) {
      if (view_batch === this) return fn();
      return in_real_world(() => {
        this.activate();
        return fn();
      });
    }
    /**
     * The record of `reaction` in this batch's view of the world, i.e. that of this batch
     * or of the (earlier) batches whose changes it includes, if any
     * @param {Reaction} reaction
     * @returns {BatchRecord | undefined}
     */
    get_record(reaction) {
      var record = this.records?.get(reaction);
      if (!async_mode_flag) return record;
      var i = this.folded.length;
      while (record === void 0 && i--) {
        record = this.folded[i].records?.get(reaction);
      }
      return record;
    }
    /**
     * @param {Value} signal
     * @param {number} status should be DIRTY or MAYBE_DIRTY
     * @param {Effect[] | null} [updated_during_traversal]
     * @returns {void}
     */
    mark(signal, status, updated_during_traversal = null) {
      var reactions = signal.reactions;
      if (reactions === null) return;
      var runes = is_runes();
      var length = reactions.length;
      for (var i = 0; i < length; i++) {
        var reaction = reactions[i];
        var flags2 = reaction.f;
        if (!runes && reaction === active_effect) continue;
        var not_dirty = (flags2 & DIRTY) === 0;
        if (eager_effects_used && (flags2 & EAGER_EFFECT) !== 0) {
          if (!this.is_fork) {
            if (not_dirty) {
              set_signal_status(reaction, status);
            }
            var eager2 = (
              /** @type {Effect} */
              reaction
            );
            if (dev_fallback_default && eager2.fn !== null) {
              eager_effects.add(eager2);
            } else {
              if (eager_updates.size === 0) queue_micro_task(eager_flush);
              eager_updates.set(eager2, this);
            }
          }
        } else if ((flags2 & DERIVED) !== 0) {
          if (not_dirty) {
            set_signal_status(reaction, status);
          }
          var derived3 = (
            /** @type {Derived} */
            reaction
          );
          view_cache?.delete(derived3);
          if (derived3.mv !== mark_version) {
            derived3.mv = mark_version;
            this.mark(derived3, MAYBE_DIRTY, updated_during_traversal);
          }
        } else if (not_dirty) {
          var effect2 = (
            /** @type {Effect} */
            reaction
          );
          if ((flags2 & BLOCK_EFFECT) !== 0 && eager_block_effects !== null) {
            set_signal_status(effect2, status);
            eager_block_effects.add(effect2);
          }
          if (updated_during_traversal !== null) {
            set_signal_status(effect2, status);
            updated_during_traversal.push(effect2);
          } else {
            this.schedule(effect2, status);
          }
        }
      }
    }
    /**
     * Schedule `effect` to be (re-)validated when this batch is processed.
     * @param {Effect} effect
     * @param {number} status DIRTY or MAYBE_DIRTY
     */
    schedule(effect2, status) {
      last_scheduled_effect = effect2;
      if (processing_batch === this || !this.started && !this.is_fork && effect2 === active_reaction) {
        this.#add(effect2, status);
        return;
      }
      if (!this.started && !this.is_fork && this.prev === null && this.next === null && view_batch === null) {
        this.#add(effect2, status);
        return;
      }
      if ((effect2.f & REACTION_IS_UPDATING) === 0) {
        status = MAYBE_DIRTY;
      }
      this.#add_dirty_effect(effect2, status);
    }
    /**
     * @param {Effect} effect
     * @param {number} status
     */
    #add(effect2, status) {
      if ((effect2.f & DIRTY) === 0) {
        set_signal_status(effect2, status);
      }
      this.#scheduled.push(effect2);
    }
    /** @param {boolean} commit whether the effects' runs become global state */
    #release_records(commit = false) {
      var records = this.records;
      if (records === null) return;
      this.records = null;
      for (const [reaction, record] of records) {
        if ((reaction.f & (DERIVED | DESTROYED)) === 0) {
          var replaced = async_mode_flag ? (reaction.f & ASYNC) !== 0 && is_outdated(record) && !is_outdated(reaction) : false;
          if (commit && !replaced) {
            promote_record(reaction, record);
            if (async_mode_flag && (reaction.f & ASYNC) !== 0) {
              for (let b = first_batch; b !== null; b = b.next) {
                if (b !== this && !b.records?.has(reaction)) {
                  b.async_deriveds?.get(
                    /** @type {Effect} */
                    reaction
                  )?.reject(OBSOLETE);
                }
              }
            }
          }
          prune_edges(reaction);
        }
        abort_record(reaction, record);
      }
    }
    /**
     * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
     * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
     * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
     */
    #move_to_front() {
      if (!async_mode_flag) return;
      var prev = (
        /** @type {Batch} */
        this.prev
      );
      var first = (
        /** @type {Batch} */
        first_batch
      );
      prev.next = this.next;
      if (this.next === null) last_batch = prev;
      else this.next.prev = prev;
      this.prev = null;
      this.next = first;
      first.prev = first_batch = this;
      this.id = first.id - 1;
    }
    #unlink() {
      if (!this.linked) return;
      var prev = this.prev;
      var next2 = this.next;
      if (prev === null) {
        first_batch = next2;
      } else {
        prev.next = next2;
      }
      if (next2 === null) {
        last_batch = prev;
      } else {
        next2.prev = prev;
      }
      this.linked = false;
      this.#release_records();
    }
  };
  var before_effects = null;
  function is_flush_blocked() {
    var reaction = active_reaction ?? active_effect;
    while (reaction !== null && (reaction.f & ROOT_EFFECT) !== 0) {
      reaction = /** @type {Effect} */
      reaction.parent;
    }
    return reaction !== null || collected_effects !== null || current_runner !== null || current_batch?.is_fork || is_destroying_effect;
  }
  function flushSync(fn) {
    if ((dev_fallback_default || async_mode_flag) && is_flush_blocked()) {
      if (dev_fallback_default) flush_sync_ignored();
      if (async_mode_flag) return (
        /** @type {T} */
        fn?.()
      );
    }
    return flush_sync(fn);
  }
  function flush_sync(fn) {
    var was_flushing_sync = is_flushing_sync;
    var previous_view_batch = view_batch !== current_batch ? view_batch : null;
    is_flushing_sync = true;
    try {
      var result;
      if (fn) {
        flush_sync();
        result = fn();
      }
      while (true) {
        flush_tasks();
        if (current_batch === null) {
          return (
            /** @type {T} */
            result
          );
        }
        current_batch.flush();
      }
    } finally {
      is_flushing_sync = was_flushing_sync;
      view_batch = previous_view_batch;
    }
  }
  function infinite_loop_guard() {
    if (dev_fallback_default) {
      var updates = /* @__PURE__ */ new Map();
      for (
        const source2 of
        /** @type {Batch} */
        current_batch.current.keys()
      ) {
        for (const [stack2, update2] of source2.updated ?? []) {
          var entry = updates.get(stack2);
          if (!entry) {
            entry = { error: update2.error, count: 0 };
            updates.set(stack2, entry);
          }
          entry.count += update2.count;
        }
      }
      for (const update2 of updates.values()) {
        if (update2.error) {
          console.error(update2.error);
        }
      }
    }
    try {
      effect_update_depth_exceeded();
    } catch (error) {
      if (dev_fallback_default) {
        define_property(error, "stack", { value: "" });
      }
      invoke_error_boundary(error, last_scheduled_effect);
    }
  }
  var is_flushing_effects = false;
  var captured_writes = null;
  var eager_block_effects = null;
  var eager_block_writes = null;
  function defer_if_pending(effect2) {
    if ((effect2.f & (EFFECT | REACTION_RAN)) !== EFFECT) return false;
    for (var boundary2 = effect2.b; boundary2 !== null; boundary2 = boundary2.parent) {
      if (boundary2.is_pending) {
        boundary2.defer_effect(effect2);
        return true;
      }
    }
    return false;
  }
  function flush_queued_effects(effects, earlier_writes = null) {
    var length = effects.length;
    if (length === 0) return earlier_writes;
    var i = 0;
    while (i < length) {
      var effect2 = effects[i++];
      if ((effect2.f & (DESTROYED | INERT)) === 0 && // don't run if already marked for destruction in the next batch
      // (this can happen if an effect writes a value which e.g. makes an if block falsy)
      !current_batch?.is_skipped(effect2) && !defer_if_pending(effect2) && is_dirty(effect2)) {
        eager_block_effects = /* @__PURE__ */ new Set();
        var version = write_version;
        update_effect(effect2);
        if (effect2.edges === null && effect2.first === null && effect2.nodes === null && effect2.teardown === null && effect2.ac === null) {
          unlink_effect(effect2);
        }
        if (eager_block_effects?.size > 0) {
          var previous_teardown_context = teardown_context;
          if (earlier_writes !== null) push_teardown_context(earlier_writes);
          var previous_eager_block_writes = eager_block_writes;
          eager_block_writes = new Map(earlier_writes);
          try {
            for (const e of eager_block_effects) {
              if ((e.f & (DESTROYED | INERT)) !== 0 || current_batch?.is_skipped(e)) continue;
              const ordered_effects = [e];
              let ancestor = e.parent;
              while (ancestor !== null) {
                if (eager_block_effects.has(ancestor)) {
                  eager_block_effects.delete(ancestor);
                  ordered_effects.push(ancestor);
                }
                ancestor = ancestor.parent;
              }
              for (let j = ordered_effects.length - 1; j >= 0; j--) {
                const e2 = ordered_effects[j];
                if ((e2.f & (DESTROYED | INERT)) !== 0 || current_batch?.is_skipped(e2)) continue;
                update_effect(e2);
              }
            }
          } finally {
            eager_block_writes = previous_eager_block_writes;
            eager_block_effects?.clear();
            teardown_context = previous_teardown_context;
          }
        }
        if (write_version !== version && current_batch !== null && captured_writes !== null) {
          for (const value of captured_writes) {
            var write = current_batch.current.get(value);
            if (write !== void 0 && write.wv > version) {
              (earlier_writes ??= /* @__PURE__ */ new Map()).set(value, write);
            }
          }
        }
      }
      captured_writes?.clear();
    }
    eager_block_effects = null;
    return earlier_writes;
  }
  function later_writer(batch, source2) {
    var later = batch.next;
    while (later !== null && (later.is_fork || !later.current.has(source2))) {
      later = later.next;
    }
    return later;
  }
  function apply(source2, entry) {
    invalidate_derived_checks();
    source2.v = entry.v;
    source2.wv = entry.wv;
    source2.f = entry.e ? source2.f | ERROR_VALUE : source2.f & ~ERROR_VALUE;
    if ((source2.f & DERIVED) !== 0) {
      source2.f |= ASSIGNED;
      update_derived_status(
        /** @type {Derived} */
        source2
      );
    }
  }
  var eager_updates = /* @__PURE__ */ new Map();
  var speculating = false;
  var eager_fallback = null;
  function speculate(fn) {
    var previous = speculating;
    speculating = true;
    try {
      return fn();
    } catch {
      return UNINITIALIZED;
    } finally {
      speculating = previous;
    }
  }
  function eager_flush() {
    flushSync(() => {
      const pending3 = async_mode_flag && first_batch !== null;
      const updates = eager_updates;
      eager_updates = /* @__PURE__ */ new Map();
      for (const [effect2, origin] of updates) {
        const version = (
          /** @type {Source<number>} */
          version_map.get(effect2)
        );
        if ((effect2.f & DESTROYED) !== 0) {
          if (async_mode_flag) {
            const batch = merge_target(origin);
            if (batch.linked && batch.current.size > 0) increment(version);
          }
          continue;
        }
        if ((effect2.f & (INERT | DIRTY)) === 0) {
          if ((effect2.f & MAYBE_DIRTY) === 0) set_signal_status(effect2, MAYBE_DIRTY);
          const dirty = pending3 ? speculate(() => is_dirty(effect2)) : is_dirty(effect2);
          if (dirty === false) continue;
        }
        increment(version);
      }
    });
  }
  var version_map = /* @__PURE__ */ new WeakMap();
  var is_eager = false;
  function in_real_world(fn) {
    var previous_batch_values = batch_values;
    var previous_view_cache = view_cache;
    var previous_view_batch = view_batch;
    view_batch = null;
    if (async_mode_flag) batch_values = view_cache = null;
    try {
      return fn();
    } finally {
      if (async_mode_flag) {
        batch_values = previous_batch_values;
        view_cache = previous_view_cache;
      }
      view_batch = previous_view_batch;
    }
  }
  function reset_branch(effect2, min_version) {
    if (min_version !== 0 && (effect2.f & BRANCH_EFFECT) !== 0 && effect2.wv < min_version) {
      return;
    }
    set_signal_status(effect2, 0);
    var e = effect2.first;
    while (e !== null) {
      reset_branch(e, min_version);
      e = e.next;
    }
  }

  // ../../node_modules/svelte/src/internal/client/dev/tracing.js
  var tracing_expressions = null;
  function tag(source2, label) {
    source2.label = label;
    tag_proxy(source2.v, label);
    return source2;
  }
  function tag_proxy(value, label) {
    var update_path;
    try {
      update_path = value?.[PROXY_PATH_SYMBOL];
    } catch {
      return value;
    }
    update_path?.call(value, label);
    return value;
  }

  // ../../node_modules/svelte/src/internal/client/reactivity/sources.js
  var eager_effects = /* @__PURE__ */ new Set();
  function set_eager_effects(v) {
    eager_effects = v;
  }
  var eager_effects_deferred = 0;
  function defer_eager_effects() {
    eager_effects_deferred++;
  }
  function flush_deferred_eager_effects() {
    if (--eager_effects_deferred === 0 && eager_effects.size > 0) {
      flush_eager_effects();
    }
  }
  function source(v, stack2) {
    var signal = {
      f: 0,
      v,
      reactions: null,
      equals,
      rv: 0,
      wv: 0
    };
    if (dev_fallback_default && tracing_mode_flag) {
      signal.created = stack2 ?? get_error("created at");
      signal.updated = null;
      signal.set_during_effect = false;
      signal.trace = null;
    }
    return signal;
  }
  // @__NO_SIDE_EFFECTS__
  function state(v, stack2) {
    const s = source(v, stack2);
    push_reaction_value(s);
    return s;
  }
  // @__NO_SIDE_EFFECTS__
  function mutable_source(initial_value, immutable = false, trackable = true) {
    const s = source(initial_value);
    if (!immutable) {
      s.equals = safe_equals;
    }
    if (legacy_mode_flag && trackable && component_context !== null && component_context.l !== null) {
      (component_context.l.s ??= []).push(s);
    }
    return s;
  }
  function check_mutation(source2) {
    if (active_reaction === null) return;
    var flags2 = eager_fallback && active_reaction === eager_fallback ? EAGER_EFFECT : active_reaction.f;
    if (((flags2 & EAGER_EFFECT) !== 0 || !untracking && (flags2 & (DERIVED | BLOCK_EFFECT | ASYNC)) !== 0) && is_runes() && (current_sources === null || !current_sources.has(source2))) {
      state_unsafe_mutation();
    }
  }
  function set(source2, value, should_proxy = false) {
    check_mutation(source2);
    return unchecked_set(source2, value, should_proxy);
  }
  function unchecked_set(source2, value, should_proxy = false) {
    let new_value = should_proxy ? proxy(value) : value;
    if (dev_fallback_default) {
      tag_proxy(
        new_value,
        /** @type {string} */
        source2.label
      );
    }
    return internal_set(source2, new_value, legacy_updates);
  }
  function set_number(source2, value) {
    check_mutation(source2);
    return internal_set(source2, value, legacy_updates);
  }
  function internal_set(source2, value, updated_during_traversal = null) {
    var same = source2.equals(value) && (source2.f & ERROR_VALUE) === 0;
    var entry = batch_values?.get(source2);
    if (!same || entry !== void 0 && (entry.e || !source2.equals.call(entry, value))) {
      var batch = Batch.ensure();
      if ((source2.f & (DERIVED | DIRTY | ASSIGNED)) === (DERIVED | DIRTY)) {
        execute_derived(
          /** @type {Derived} */
          source2
        );
      }
      batch.capture(source2, value, same, false, updated_during_traversal);
      if (dev_fallback_default) {
        if (tracing_mode_flag || active_effect !== null) {
          source2.updated ??= /* @__PURE__ */ new Map();
          source_stacks.add(source2);
          const count = (source2.updated.get("")?.count ?? 0) + 1;
          source2.updated.set("", { error: (
            /** @type {any} */
            null
          ), count });
          if (tracing_mode_flag || count > 5) {
            const error = get_error("updated at");
            if (error !== null) {
              let entry2 = source2.updated.get(error.stack);
              if (!entry2) {
                entry2 = { error, count: 0 };
                source2.updated.set(error.stack, entry2);
              }
              entry2.count++;
            }
          }
        }
        if (active_effect !== null) {
          source2.set_during_effect = true;
        }
      }
      if (is_runes() && active_effect !== null && (active_effect.f & (DIRTY | MAYBE_DIRTY | BRANCH_EFFECT | ROOT_EFFECT)) === 0) {
        record_write(source2);
      }
    } else if (is_destroying_effect) {
      teardown_write(source2);
    }
    return value;
  }
  function flush_eager_effects() {
    in_real_world(run_eager_effects);
  }
  function run_eager_effects() {
    for (const effect2 of eager_effects) {
      if ((effect2.f & (DIRTY | MAYBE_DIRTY)) === 0) {
        set_signal_status(effect2, MAYBE_DIRTY);
      }
      let dirty;
      try {
        dirty = is_dirty(effect2);
      } catch {
        dirty = true;
      }
      if (dirty) {
        update_effect(effect2);
      }
    }
    eager_effects.clear();
  }
  function increment(source2) {
    set_number(source2, source2.v + 1);
  }
  function unchecked_increment(source2) {
    unchecked_set(source2, source2.v + 1);
  }

  // ../../node_modules/svelte/src/internal/client/dev/debug.js
  function stringify_derived(fn) {
    return `{${fn.toString().replace(/^async \(\) => /, "").replace(/^\(/, "").replace(/\$\.get\((.+?)\)/g, (_, name) => name).replace(/\$\.track_reactivity_loss\((.+?)\)\(\)/g, (_, name) => name).replace(/\)$/, "")}}`;
  }

  // ../../node_modules/svelte/src/internal/client/reactivity/deriveds.js
  var reactivity_loss_tracker = null;
  function set_reactivity_loss_tracker(v) {
    reactivity_loss_tracker = v;
  }
  var recent_async_deriveds = /* @__PURE__ */ new Set();
  // @__NO_SIDE_EFFECTS__
  function derived(fn) {
    var flags2 = DERIVED | DIRTY;
    if (active_effect !== null) {
      active_effect.f |= EFFECT_PRESERVED;
    }
    const signal = {
      ctx: component_context,
      deps: null,
      dv: null,
      edges: null,
      effects: null,
      equals,
      f: flags2,
      fn,
      reactions: null,
      mv: 0,
      rv: 0,
      v: (
        /** @type {V} */
        UNINITIALIZED
      ),
      wv: 0,
      parent: active_effect,
      ac: null
    };
    if (dev_fallback_default && tracing_mode_flag) {
      signal.created = get_error("created at");
    }
    return signal;
  }
  var OBSOLETE = /* @__PURE__ */ Symbol("obsolete");
  // @__NO_SIDE_EFFECTS__
  function async_expression(fn, label, location2, onready) {
    var signal = source(
      /** @type {V} */
      UNINITIALIZED
    );
    signal.f |= ASYNC;
    if (dev_fallback_default) signal.label = label ?? stringify_derived(fn);
    var deferreds = /* @__PURE__ */ new Set();
    var runner = current_runner;
    var resolver = runner && current_batch;
    var waiting = runner && [];
    function flush_waiting(continued = false) {
      var fns = waiting;
      if (fns === null) return;
      waiting = continued ? null : [];
      if (continued) resolver = null;
      for (const fn2 of fns) fn2();
    }
    async_effect(() => {
      var effect2 = (
        /** @type {Effect} */
        active_effect
      );
      if (dev_fallback_default) {
        reactivity_loss_tracker = { effect: effect2, effect_deps: /* @__PURE__ */ new Set(), warned: false };
      }
      var d = deferred();
      try {
        var result = fn();
        if (result === UNINITIALIZED) return;
        var promise = Promise.resolve(result);
        var abort_signal2 = abort_controller?.signal;
        promise.then(
          (value) => {
            unset_context();
            if (!abort_signal2?.aborted) d.resolve(value);
          },
          (e) => {
            unset_context();
            if (abort_signal2?.aborted || e === STALE_REACTION && runner === null) {
              return;
            }
            d.reject(e === STALE_REACTION ? OBSOLETE : e);
          }
        );
      } catch (error) {
        d.reject(error);
      }
      if (dev_fallback_default) {
        if (reactivity_loss_tracker) {
          if (effect2.deps !== null) {
            const skipped_deps = get_skipped_deps();
            for (let i = 0; i < skipped_deps; i += 1) {
              reactivity_loss_tracker.effect_deps.add(effect2.deps[i]);
            }
          }
          if (new_deps !== null) {
            for (let i = 0; i < new_deps.length; i += 1) {
              reactivity_loss_tracker.effect_deps.add(new_deps[i]);
            }
          }
        }
        reactivity_loss_tracker = null;
      }
      var batch = (
        /** @type {Batch} */
        current_batch
      );
      var decrement_pending = increment_pending();
      batch.async_deriveds?.get(effect2)?.reject(OBSOLETE);
      deferreds.add(d);
      (batch.async_deriveds ??= /* @__PURE__ */ new Map()).set(effect2, d);
      const handler = (value, error = void 0) => {
        if (dev_fallback_default) {
          invariant(view_batch === null, "Batch is currently active");
          reactivity_loss_tracker = null;
        }
        if (waiting !== null && error !== OBSOLETE) {
          resolver ??= batch;
          if (merge_target(batch) !== merge_target(resolver)) {
            waiting.push(() => {
              var obsolete = (effect2.f & DESTROYED) !== 0 || (batch.linked ? batch.async_deriveds?.get(effect2) !== d : !merge_target(batch).linked);
              handler(value, obsolete ? OBSOLETE : error);
            });
            return;
          }
        }
        decrement_pending();
        deferreds.delete(d);
        if (error) {
          if (waiting !== null && resolver !== null && (deferreds.size > 0 || error === OBSOLETE) && merge_target(resolver) === merge_target(batch) && merge_target(batch).async_deriveds?.get(effect2) === d) {
            resolver = null;
            flush_waiting();
            return;
          } else if (error === OBSOLETE) {
            return;
          }
        }
        var same = signal.equals(value) && !error && (signal.f & ERROR_VALUE) === 0;
        merge_target(batch).capture(signal, error ?? value, same, !!error);
        if (runner !== null) {
          runner.switch(batch);
          runner.continued.push(() => flush_waiting(true));
          runner = null;
        }
        onready?.(error);
        onready = void 0;
        if (dev_fallback_default && location2 !== void 0 && !signal.equals(value)) {
          recent_async_deriveds.add(signal);
          setTimeout(() => {
            if (recent_async_deriveds.has(signal) && (effect2.f & DESTROYED) === 0) {
              await_waterfall({
                name: (
                  /** @type {string} */
                  signal.label
                ),
                location: location2
              });
              recent_async_deriveds.delete(signal);
            }
          });
        }
      };
      d.promise.then(handler, (e) => handler(null, e || "unknown"));
    });
    teardown(() => {
      onready?.(OBSOLETE);
      onready = void 0;
      for (const d of deferreds) {
        d.reject(OBSOLETE);
      }
      if (waiting !== null) queueMicrotask(() => flush_waiting(true));
    });
    return signal;
  }
  function is_uninitialized(signal) {
    return (batch_values?.get(signal) ?? signal).v === UNINITIALIZED;
  }
  // @__NO_SIDE_EFFECTS__
  function user_derived(fn) {
    const d = /* @__PURE__ */ derived(fn);
    if (!async_mode_flag) push_reaction_value(d);
    return d;
  }
  // @__NO_SIDE_EFFECTS__
  function derived_safe_equal(fn) {
    const signal = /* @__PURE__ */ derived(fn);
    signal.equals = safe_equals;
    return signal;
  }
  function destroy_derived_effects(derived3) {
    var effects = derived3.effects;
    if (effects !== null) {
      derived3.effects = null;
      for (var i = 0; i < effects.length; i += 1) {
        destroy_effect(
          /** @type {Effect} */
          effects[i]
        );
      }
    }
  }
  var stack = [];
  function execute_derived(derived3) {
    var prev_active_effect = active_effect;
    var parent = derived3.parent;
    if (!is_destroying_effect && parent !== null && derived3.v !== UNINITIALIZED && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
    (parent.f & (DESTROYED | INERT)) !== 0) {
      derived_inert();
      update_derived_status(derived3);
      return derived3.v;
    }
    if (dev_fallback_default && includes.call(stack, derived3)) {
      derived_references_self();
    }
    set_active_effect(parent);
    var prev_eager_effects = eager_effects;
    if (dev_fallback_default) {
      set_eager_effects(/* @__PURE__ */ new Set());
      stack.push(derived3);
    }
    try {
      destroy_derived_effects(derived3);
      return update_reaction(derived3);
    } finally {
      set_active_effect(prev_active_effect);
      if (dev_fallback_default) {
        set_eager_effects(prev_eager_effects);
        stack.pop();
      }
    }
  }
  function update_derived(derived3) {
    if (!is_dirty(derived3)) return;
    var records = view_batch?.records;
    var record = records?.get(derived3);
    var owner = record === void 0 ? null : get_live_effect(derived3);
    if (record !== void 0 && is_current(record.deps, record.dv, owner)) {
      if (is_destroyed(owner)) return;
      records.delete(derived3);
      promote_record(derived3, record);
    } else {
      execute_derived(derived3);
    }
  }
  function get_view(derived3) {
    if (!async_mode_flag) return derived3;
    var cache2 = (
      /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
      view_cache
    );
    var entry = cache2.get(derived3);
    if (entry !== void 0) return entry;
    if (derived_checks !== null && (derived3.f & CONNECTED) === 0) {
      entry = get_view_check(derived3);
      if (entry !== void 0) return entry;
    }
    var checks_version = derived_checks_version;
    var owner = get_live_effect(derived3);
    var batch = (
      /** @type {Batch} */
      view_batch
    );
    var written = (
      /** @type {Map<Value, BatchValue>} */
      batch_values.get(derived3)
    );
    var held = written ?? derived3;
    var assigned = written === void 0 ? (derived3.f & ASSIGNED) !== 0 : written.assigned;
    var record = (
      /** @type {DerivedRecord | undefined} */
      batch.get_record(derived3)
    );
    if (assigned && !changed_since((record ?? derived3).deps, held.wv, owner)) {
      entry = held;
    } else if (record !== void 0 && is_current(record.deps, record.dv, owner)) {
      entry = record;
    } else if (written === void 0 && !assigned && derived3.dv !== null && is_current(derived3.deps, derived3.dv, owner)) {
      entry = derived3;
    } else {
      execute_derived(derived3);
      entry = /** @type {DerivedRecord | undefined} */
      batch.records?.get(derived3) ?? derived3;
    }
    if (is_destroyed(owner) || checks_version !== derived_checks_version) return entry;
    if ((derived3.f & CONNECTED) !== 0) {
      cache2.set(derived3, entry);
    } else if (derived_checks !== null) {
      derived_checks.set(derived3, { entry, wv: entry.wv });
    }
    return entry;
  }
  function freeze_derived_effects(derived3) {
    if (derived3.effects === null) return;
    for (const e of derived3.effects) {
      if (e.teardown || (e.f & HAS_ABORT_CONTROLLER) !== 0) {
        e.teardown?.();
        abort_all(e);
        if (e.fn !== null) e.teardown = noop;
        remove_reactions(e);
        destroy_effect_children(e);
      }
    }
  }
  function unfreeze_derived_effects(derived3) {
    if (derived3.effects === null) return;
    for (const e of derived3.effects) {
      if (e.teardown && e.fn !== null) {
        update_effect(e);
      }
    }
  }

  // ../../node_modules/svelte/src/internal/client/legacy.js
  var captured_signals = null;

  // ../../node_modules/svelte/src/internal/client/dom/elements/misc.js
  var listening_to_form_reset = false;
  function add_form_reset_listener() {
    if (!listening_to_form_reset) {
      listening_to_form_reset = true;
      add_event_listener(
        document,
        "reset",
        (evt) => {
          if (!(evt.target instanceof HTMLFormElement)) return;
          const form = evt.target;
          Promise.resolve().then(function callback() {
            if (evt.eventPhase !== Event.NONE) {
              setTimeout(callback);
              return;
            }
            if (!evt.defaultPrevented) {
              var elements = (
                /** @type {HTMLFormControlsCollection} */
                Reflect.get(HTMLFormElement.prototype, "elements", form)
              );
              for (const e of elements) {
                e[FORM_RESET_HANDLER]?.();
              }
            }
          });
        },
        // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
        { capture: true }
      );
    }
  }

  // ../../node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
  function without_reactive_context(fn) {
    var previous_reaction = active_reaction;
    var previous_effect = active_effect;
    set_active_reaction(null);
    set_active_effect(null);
    try {
      return fn();
    } finally {
      set_active_reaction(previous_reaction);
      set_active_effect(previous_effect);
    }
  }
  function listen_to_event_and_reset_event(element2, event2, handler, on_reset = handler) {
    element2.addEventListener(event2, () => without_reactive_context(handler));
    const prev = (
      /** @type {any} */
      element2[FORM_RESET_HANDLER]
    );
    if (prev) {
      element2[FORM_RESET_HANDLER] = () => {
        prev();
        on_reset(true);
      };
    } else {
      element2[FORM_RESET_HANDLER] = () => on_reset(true);
    }
    add_form_reset_listener();
  }
  function is_selected(values, value) {
    return value !== null && typeof value === "object" ? values.some((item) => item === value || get_proxied_value(item) === value) : values.includes(value);
  }

  // ../../node_modules/svelte/src/internal/client/runtime.js
  var is_destroying_effect = false;
  var teardown_version = 0;
  function set_is_destroying_effect(value, version = write_version) {
    is_destroying_effect = value;
    teardown_version = version;
  }
  var teardown_run = { v: void 0, wv: 0, e: false, assigned: false };
  var active_reaction = null;
  var updating_reaction = null;
  var untracking = false;
  function set_active_reaction(reaction) {
    active_reaction = reaction;
  }
  var active_effect = null;
  function set_active_effect(effect2) {
    active_effect = effect2;
  }
  var current_sources = null;
  function push_reaction_value(value) {
    if (active_reaction !== null && (!async_mode_flag && (active_reaction.f & REACTION_IS_UPDATING) !== 0 || (active_reaction.f & DERIVED) !== 0)) {
      (current_sources ??= /* @__PURE__ */ new Set()).add(value);
    }
  }
  var new_deps = null;
  var view_read_versions = null;
  var untracked_writes = null;
  function record_write(source2) {
    if (updating_reaction !== null) {
      (untracked_writes ??= []).push(source2);
    }
  }
  var write_version = 1;
  var read_stack = [];
  var read_start = 1;
  var read_end = 1;
  function get_skipped_deps() {
    return read_end - read_start - (new_deps === null ? 0 : new_deps.length);
  }
  var update_id = 0;
  var update_version = 0;
  function set_update_version(value) {
    update_version = value;
  }
  var checked_deps = 0;
  var derived_checks = null;
  var read_stamp = 0;
  var derived_checks_version = 0;
  function invalidate_derived_checks() {
    if (checked_deps !== 0 || batch_values !== null) {
      derived_checks?.clear();
      derived_checks_version++;
      read_stamp = next_mark_version();
    }
  }
  function end_derived_checks() {
    checked_deps = 0;
    derived_checks = null;
  }
  function get_view_check(derived3) {
    if (derived_checks === null) return;
    var check = derived_checks.get(derived3);
    if (check && check.entry.wv === check.wv) return check.entry;
  }
  function increment_write_version(is_derived = false) {
    if (!is_derived) invalidate_derived_checks();
    return ++write_version;
  }
  function version_of(signal) {
    if (batch_values === null) {
      if ((signal.f & DERIVED) !== 0) update_derived(
        /** @type {Derived} */
        signal
      );
      return signal.wv;
    }
    if ((signal.f & DERIVED) !== 0) {
      return get_view(
        /** @type {Derived} */
        signal
      ).wv;
    }
    return (batch_values.get(signal) ?? signal).wv;
  }
  function is_current(deps, dv, owner = null) {
    if (deps !== null) {
      if (checked_deps !== 0 && batch_values !== null) {
        checked_deps += dv.length;
        if (checked_deps > 1e5) derived_checks ??= /* @__PURE__ */ new Map();
      }
      for (var i = 0; i < dv.length; i++) {
        var version = version_of(deps[i]);
        if (is_destroyed(owner)) return true;
        if (version !== dv[i]) return false;
      }
    }
    return true;
  }
  function changed_since(deps, wv, owner = null, unchanged = null) {
    if (deps !== null) {
      for (var i = 0; i < deps.length; i++) {
        if (is_destroyed(owner)) return false;
        var dep = deps[i];
        if ((dep.f & DERIVED) === 0) {
          if (version_of(dep) > wv) return true;
          continue;
        }
        var run3 = (
          /** @type {Derived} */
          dep
        );
        if (batch_values === null) {
          update_derived(
            /** @type {Derived} */
            dep
          );
        } else {
          run3 = get_view(
            /** @type {Derived} */
            dep
          );
        }
        if (is_destroyed(owner)) return false;
        if (run3.wv > wv) {
          var assigned = run3 === dep ? (dep.f & ASSIGNED) !== 0 : !("dv" in run3);
          if (assigned) return true;
          if (unchanged === null) {
            unchanged = /* @__PURE__ */ new Set();
          } else if (unchanged.has(run3)) {
            continue;
          }
          if (changed_since(
            /** @type {DerivedRecord} */
            run3.deps,
            wv,
            owner,
            unchanged
          )) {
            return true;
          }
          unchanged.add(run3);
        }
      }
    }
    return false;
  }
  function run_of(reaction) {
    return (reaction.f & (BLOCK_EFFECT | ASYNC)) !== 0 && view_batch?.get_record(reaction) || reaction;
  }
  function get_live_effect(reaction) {
    var effect2 = (reaction.f & DERIVED) !== 0 ? (
      /** @type {Derived} */
      reaction.parent
    ) : (
      /** @type {Effect} */
      reaction
    );
    return is_destroyed(effect2) ? null : effect2;
  }
  function is_destroyed(effect2) {
    return effect2 !== null && (effect2.f & DESTROYED) !== 0;
  }
  function is_dirty(reaction) {
    var flags2 = reaction.f;
    if ((flags2 & (DIRTY | MAYBE_DIRTY)) === 0) {
      return false;
    }
    if ((flags2 & (DIRTY | ASSIGNED)) === DIRTY) return true;
    var owner = get_live_effect(reaction);
    if ((flags2 & ASSIGNED) !== 0) {
      if (changed_since(reaction.deps, reaction.wv, owner)) return true;
    } else {
      var run3 = run_of(reaction);
      var deps = run3.deps;
      var dv = run3.dv;
      if (dv === null) return true;
      if (checked_deps !== 0 && (flags2 & (CONNECTED | DERIVED)) === DERIVED && batch_values === null) {
        var derived3 = (
          /** @type {Derived} */
          reaction
        );
        var version = read_stamp;
        if (derived3.mv === version) return false;
        if (!is_current(deps, dv, owner)) return true;
        if (version === read_stamp && !is_destroyed(owner)) derived3.mv = version;
      } else if (!is_current(deps, dv, owner)) {
        return true;
      }
    }
    if (is_destroyed(owner)) return false;
    if ((flags2 & CONNECTED) !== 0) {
      set_signal_status(reaction, 0);
    }
    return false;
  }
  function schedule_possible_effect_self_invalidation(value, effect2, version, status = DIRTY) {
    var reactions = value.reactions;
    if (reactions === null) return;
    if (!async_mode_flag && current_sources !== null && current_sources.has(value)) {
      return;
    }
    for (var i = 0; i < reactions.length; i++) {
      var reaction = reactions[i];
      if ((reaction.f & DERIVED) !== 0) {
        var derived3 = (
          /** @type {Derived} */
          reaction
        );
        if (derived3.mv === version) continue;
        derived3.mv = version;
        schedule_possible_effect_self_invalidation(derived3, effect2, version, MAYBE_DIRTY);
      } else if (effect2 === reaction) {
        Batch.ensure().schedule(effect2, status);
      }
    }
  }
  var abort_controller = null;
  var abort_signals_used = false;
  function abort_signal(controller) {
    if (abort_signals_used && controller) {
      without_reactive_context(() => controller.abort(STALE_REACTION));
    }
  }
  function abort_record(reaction, record, rerun = false) {
    if (!abort_signals_used || !record?.ac) return;
    for (var b = first_batch; b !== null; b = b.next) {
      if (b.records?.get(reaction) === record && !(rerun && (b === view_batch || supersedes(current_batch, b)))) {
        return;
      }
    }
    abort_signal(record.ac);
    record.ac = null;
  }
  function abort_replaced(reaction, flags2) {
    var batch = current_batch;
    var is_derived = (flags2 & DERIVED) !== 0;
    if (is_derived && is_destroying_effect && !is_eager) return;
    var real = batch === null || !batch.is_fork;
    abort_record(reaction, view_batch?.records?.get(reaction), true);
    if (is_derived ? batch_values === null || real && is_outdated(reaction) : real) {
      abort_signal(reaction.ac);
    }
    for (var b = first_batch; b !== null; b = b.next) {
      if (supersedes(batch, b)) abort_record(reaction, b.records?.get(reaction), true);
    }
  }
  function set_global_signal(reaction) {
    abort_signal(reaction.ac);
    reaction.ac = abort_controller;
  }
  function is_outdated({ deps, dv }) {
    return dv === null || dv.some((version, i) => (
      /** @type {Value[]} */
      deps[i].wv !== version
    ));
  }
  function supersedes(batch, other) {
    return batch !== null && !batch.is_fork && !other.is_fork && other.id < batch.id && (batch_values === null || other.previous.size === 0 || batch.folded.includes(other));
  }
  function abort_all(reaction) {
    if (!abort_signals_used || (reaction.f & HAS_ABORT_CONTROLLER) === 0) return false;
    reaction.f ^= HAS_ABORT_CONTROLLER;
    abort_signal(reaction.ac);
    reaction.ac = null;
    for (var b = first_batch; b !== null; b = b.next) {
      var record = b.records?.get(reaction);
      if (record?.ac) {
        abort_signal(record.ac);
        record.ac = null;
      }
    }
    return true;
  }
  function is_recorded_effect(flags2) {
    if ((flags2 & ASYNC) === 0 && (flags2 & (BLOCK_EFFECT | REACTION_RAN)) !== (BLOCK_EFFECT | REACTION_RAN)) {
      return false;
    }
    return view_batch !== null && view_batch === current_batch;
  }
  function update_reaction(reaction) {
    const batch = current_batch;
    var previous_deps = new_deps;
    var previous_read_start = read_start;
    var previous_view_read_versions = view_read_versions;
    var previous_untracked_writes = untracked_writes;
    var previous_reaction = active_reaction;
    var previous_updating_reaction = updating_reaction;
    var previous_sources = current_sources;
    var previous_component_context = component_context;
    var previous_untracking = untracking;
    var previous_update_version = update_version;
    var flags2 = reaction.f;
    var deps = reaction.deps;
    read_start = read_end;
    new_deps = /** @type {null | Value[]} */
    null;
    view_read_versions = null;
    untracked_writes = null;
    active_reaction = (flags2 & (BRANCH_EFFECT | ROOT_EFFECT)) === 0 ? reaction : null;
    current_sources = null;
    updating_reaction = reaction;
    set_component_context(reaction.ctx);
    untracking = false;
    update_version = ++update_id;
    var previous_abort_controller = abort_controller;
    abort_controller = null;
    if (abort_signals_used && (flags2 & HAS_ABORT_CONTROLLER) !== 0) {
      abort_replaced(reaction, flags2);
    }
    try {
      reaction.f |= REACTION_IS_UPDATING;
      var fn = (
        /** @type {Function} */
        reaction.fn
      );
      var result = fn();
      reaction.f |= REACTION_RAN;
      update_dependencies(reaction, flags2, result, false);
      if (untracked_writes !== null && is_runes() && !untracking && // bail out if the effect didn't read anything
      read_end > read_start && (reaction.f & (DERIVED | MAYBE_DIRTY | DIRTY)) === 0) {
        var version = next_mark_version();
        for (var i = 0; i < /** @type {Source[]} */
        untracked_writes.length; i++) {
          schedule_possible_effect_self_invalidation(
            untracked_writes[i],
            /** @type {Effect} */
            reaction,
            version
          );
        }
      }
      if (untracked_writes !== null && previous_reaction !== null && previous_reaction === previous_updating_reaction && previous_reaction !== reaction) {
        if (previous_untracked_writes === null) {
          previous_untracked_writes = untracked_writes;
        } else {
          previous_untracked_writes.push(.../** @type {Source[]} */
          untracked_writes);
        }
      }
      return result;
    } catch (error) {
      var value = error;
      try {
        if (speculating && (flags2 & DERIVED) !== 0) throw error;
        value = handle_error(error);
      } finally {
        update_dependencies(reaction, flags2, value, value === error);
      }
      return value;
    } finally {
      var signal = (
        /** @type {AbortController | null} */
        abort_controller?.signal
      );
      if (abort_signals_used && batch !== null && signal !== void 0) {
        signal.addEventListener("abort", () => {
          if (current_batch !== null) {
            const target = merge_target(batch);
            if (target !== current_batch && target.linked && !target.is_fork) {
              (current_batch.merge_requests ??= /* @__PURE__ */ new Set()).add(target);
            }
          }
        });
      }
      if (new_deps !== null) restore_reads(new_deps, new_deps.length);
      if (deps !== null) restore_reads(deps, get_skipped_deps());
      reaction.f ^= REACTION_IS_UPDATING;
      read_end = read_start;
      read_start = previous_read_start;
      new_deps = previous_deps;
      view_read_versions = previous_view_read_versions;
      untracked_writes = previous_untracked_writes;
      active_reaction = previous_reaction;
      updating_reaction = previous_updating_reaction;
      current_sources = previous_sources;
      set_component_context(previous_component_context);
      untracking = previous_untracking;
      update_version = previous_update_version;
      abort_controller = previous_abort_controller;
    }
  }
  function restore_reads(deps, length) {
    if (read_start === 1) {
      for (let i = 0; i < length; i++) deps[i].rv = 0;
    } else {
      for (let i = length - 1; i >= 0; i--) deps[i].rv = /** @type {number} */
      read_stack.pop();
    }
  }
  function update_dependencies(reaction, flags2, value, error) {
    var deps = reaction.deps;
    var length = read_end - read_start;
    var dv = reaction.dv;
    if ((reaction.f & DESTROYED) !== 0) {
      abort_signal(abort_controller);
      return;
    }
    if (abort_signals_used && abort_controller !== null && (reaction.f & HAS_ABORT_CONTROLLER) === 0) {
      abort_signal(abort_controller);
      abort_controller = null;
    }
    if ((flags2 & DERIVED) !== 0 && is_destroying_effect && !is_eager) {
      store_teardown_run(deps, length, flags2, value, error);
      return;
    }
    if ((flags2 & DERIVED) !== 0 && batch_values === null && first_batch !== null && first_batch.next !== null) {
      keep_global_run(
        /** @type {Derived} */
        reaction,
        flags2
      );
    }
    if (new_deps === null && batch_values === null && dv !== null && length === deps?.length && reaction.edges === deps && (flags2 & (BLOCK_EFFECT | ASYNC)) === 0) {
      for (var i = 0; i < length; i++) dv[i] = deps[i].wv;
      if (dv.length !== length) dv.length = length;
      if ((flags2 & DERIVED) !== 0) set_derived_value(
        /** @type {Derived} */
        reaction,
        value,
        error
      );
      if (abort_signals_used && (reaction.ac || abort_controller)) set_global_signal(reaction);
      return;
    }
    update_record(reaction, flags2, length, value, error);
  }
  function set_derived_value(derived3, value, error) {
    if (speculating && error) {
      derived3.dv = null;
      set_signal_status(derived3, DIRTY);
      return;
    }
    var flags2 = derived3.f & ~ASSIGNED;
    if (error || (flags2 & ERROR_VALUE) !== 0 || !derived3.equals(value)) {
      derived3.v = value;
      derived3.wv = increment_write_version(true);
      flags2 = error ? flags2 | ERROR_VALUE : flags2 & ~ERROR_VALUE;
    }
    derived3.f = flags2;
    update_derived_status(derived3);
  }
  function update_record(reaction, flags2, length, value, error) {
    var should_record = is_recorded_effect(flags2);
    var deps = reaction.deps;
    var read = deps;
    var skipped_deps = get_skipped_deps();
    if (new_deps !== null || skipped_deps !== deps?.length) {
      read = skipped_deps === 0 ? new_deps : (
        /** @type {Value[]} */
        deps.slice(0, skipped_deps).concat(new_deps ?? [])
      );
    }
    var dv = (!should_record && batch_values === null ? reaction.dv : view_read_versions) ?? [];
    if (batch_values === null) {
      for (var i = 0; i < length; i++) dv[i] = /** @type {Value[]} */
      read[i].wv;
    } else {
      for (i = 0; i < length; i++) {
        var dep = (
          /** @type {Value[]} */
          read[i]
        );
        if ((dep.f & DERIVED) === 0) {
          dv[i] = (batch_values.get(dep) ?? dep).wv;
        } else {
          dv[i] ??= -1;
        }
      }
    }
    if (batch_values !== null && (flags2 & DERIVED) !== 0) {
      var derived3 = (
        /** @type {Derived} */
        reaction
      );
      var written = batch_values.get(derived3);
      should_record = written !== void 0 && written.wv !== derived3.wv;
      for (i = 0; !should_record && i < length; i++) {
        dep = /** @type {Value[]} */
        read[i];
        should_record = dv[i] !== dep.wv || (dep.f & (DIRTY | MAYBE_DIRTY)) !== 0;
      }
      if (!should_record) keep_global_run(derived3, flags2);
    }
    if (dv.length !== length) dv.length = length;
    var keep = should_record || has_batch_record(reaction);
    var tracking = effect_tracking() && (reaction.f & CONNECTED) !== 0;
    var edges = reaction.edges;
    if (should_record && edges !== null) {
      if (new_deps !== null) {
        reaction.edges = edges = edges.slice();
        for (dep of new_deps) {
          if (!includes.call(edges, dep)) {
            edges.push(dep);
            if (tracking) (dep.reactions ??= []).push(reaction);
          }
        }
      }
    } else if (!keep && edges === deps) {
      if (edges !== null) {
        for (i = skipped_deps; i < edges.length; i++) remove_reaction(reaction, edges[i]);
      }
      if (tracking && new_deps !== null) {
        for (dep of new_deps) (dep.reactions ??= []).push(reaction);
      }
      reaction.edges = read;
    } else {
      var added = new Set(read);
      if (keep) {
        for (var b = first_batch; b !== null; b = b.next) {
          for (dep of b.records?.get(reaction)?.deps ?? []) added.add(dep);
        }
      }
      var next2 = keep ? Array.from(added) : read;
      for (dep of edges ?? []) {
        if (!added.delete(dep)) remove_reaction(reaction, dep);
      }
      if (tracking) {
        for (dep of added) (dep.reactions ??= []).push(reaction);
      }
      reaction.edges = next2;
    }
    if (should_record) {
      var batch = (
        /** @type {Batch} */
        view_batch
      );
      (batch.records ??= /* @__PURE__ */ new Map()).set(
        reaction,
        (flags2 & DERIVED) !== 0 ? {
          deps: read,
          dv,
          v: value,
          e: error,
          wv: derived_version(
            /** @type {Derived} */
            reaction,
            batch,
            value,
            error
          ),
          ac: abort_controller
        } : { deps: read, dv, ac: abort_controller }
      );
    } else {
      reaction.deps = read;
      reaction.dv = dv;
      if (abort_signals_used && (reaction.ac || abort_controller)) set_global_signal(reaction);
      if ((flags2 & DERIVED) !== 0) {
        set_derived_value(
          /** @type {Derived} */
          reaction,
          value,
          error
        );
        view_batch?.records?.delete(reaction);
      }
    }
  }
  function keep_global_run(derived3, flags2) {
    var dv = derived3.dv;
    if (
      // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
      dv === null || dv.length === 0 || // an assigned value isn't a run, see `get_view`
      (flags2 & ASSIGNED) !== 0
    ) {
      return;
    }
    var record;
    var ac = abort_signals_used ? derived3.ac : null;
    var live = ac !== null && current_batch !== null && current_batch.is_fork && !ac.signal.aborted;
    for (var batch = first_batch; batch !== null; batch = batch.next) {
      if (batch !== view_batch && !batch.records?.has(derived3)) {
        if (ac === null || live || supersedes(current_batch, batch)) {
          record ??= {
            deps: derived3.deps,
            dv: dv.slice(),
            v: derived3.v,
            wv: derived3.wv,
            e: (flags2 & ERROR_VALUE) !== 0
          };
          (batch.records ??= /* @__PURE__ */ new Map()).set(derived3, record);
        }
      }
    }
    if (live && record !== void 0) {
      record.ac = ac;
      derived3.ac = null;
    }
  }
  function derived_version(derived3, batch, value, error) {
    if (!async_mode_flag) return derived3.wv;
    if (!error) {
      var previous = (
        /** @type {DerivedRecord | undefined} */
        batch.get_record(derived3)
      );
      if (previous !== void 0 && !previous.e && derived3.equals.call(previous, value)) {
        return previous.wv;
      }
      if ((derived3.f & ERROR_VALUE) === 0 && derived3.equals(value)) return derived3.wv;
    }
    return increment_write_version(true);
  }
  function promote_record(reaction, record) {
    reaction.deps = record.deps;
    reaction.dv = (reaction.f & DERIVED) !== 0 ? record.dv.slice() : record.dv;
    if ((reaction.f & DERIVED) !== 0) {
      var derived3 = (
        /** @type {Derived} */
        reaction
      );
      derived3.v = record.v;
      derived3.wv = /** @type {number} */
      record.wv;
      derived3.f = (record.e ? derived3.f | ERROR_VALUE : derived3.f & ~ERROR_VALUE) & ~ASSIGNED;
      update_derived_status(derived3);
    }
    if (abort_signals_used) abort_signal(reaction.ac);
    reaction.ac = record.ac ?? null;
    record.ac = null;
  }
  function has_batch_record(reaction) {
    for (var batch = first_batch; batch !== null; batch = batch.next) {
      if (batch.records?.has(reaction)) return true;
    }
    return false;
  }
  function prune_edges(effect2) {
    var edges = effect2.edges;
    var deps = effect2.deps;
    if (edges === deps || has_batch_record(effect2)) return;
    for (
      var dep of
      /** @type {Value[]} */
      edges
    ) {
      if (deps === null || !includes.call(deps, dep)) remove_reaction(effect2, dep);
    }
    effect2.edges = deps;
  }
  function add_reaction(signal, reaction) {
    var reactions = signal.reactions ??= [];
    if (!includes.call(reactions, reaction)) reactions.push(reaction);
  }
  function remove_reaction(signal, dependency) {
    let reactions = dependency.reactions;
    if (reactions !== null) {
      var index2 = index_of.call(reactions, signal);
      if (index2 !== -1) {
        var new_length = reactions.length - 1;
        if (new_length === 0) {
          reactions = dependency.reactions = null;
        } else {
          reactions[index2] = reactions[new_length];
          reactions.pop();
        }
      }
    }
    if (reactions === null && (dependency.f & DERIVED) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
    // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
    // allows us to skip the expensive work of disconnecting and immediately reconnecting it
    (new_deps === null || !includes.call(new_deps, dependency))) {
      var derived3 = (
        /** @type {Derived} */
        dependency
      );
      if ((derived3.f & CONNECTED) !== 0) {
        derived3.f ^= CONNECTED;
        view_cache?.delete(derived3);
      }
      if (derived3.v !== UNINITIALIZED) {
        update_derived_status(derived3);
      }
      if (abort_signals_used && abort_all(derived3)) {
        invalidate_derived_checks();
        set_signal_status(derived3, DIRTY);
        derived3.dv = null;
        for (var b = first_batch; b !== null; b = b.next) b.records?.delete(derived3);
        view_cache?.delete(derived3);
      }
      freeze_derived_effects(derived3);
      remove_reactions(derived3);
    }
  }
  function remove_reactions(signal) {
    var dependencies = signal.edges;
    if (dependencies === null) return;
    for (var i = 0; i < dependencies.length; i++) {
      remove_reaction(signal, dependencies[i]);
    }
  }
  function update_effect(effect2) {
    var flags2 = effect2.f;
    if ((flags2 & DESTROYED) !== 0) {
      return;
    }
    set_signal_status(effect2, 0);
    var previous_effect = active_effect;
    active_effect = effect2;
    var previous_renderer = custom_renderers_flag ? push_renderer(effect2.r) : null;
    if (dev_fallback_default) {
      var previous_component_fn = dev_current_component_function;
      set_dev_current_component_function(effect2.component_function);
      var previous_stack = (
        /** @type {any} */
        dev_stack
      );
      set_dev_stack(effect2.dev_stack ?? dev_stack);
    }
    try {
      if ((flags2 & (BLOCK_EFFECT | MANAGED_EFFECT)) !== 0) {
        destroy_block_effect_children(effect2);
      } else {
        destroy_effect_children(effect2);
      }
      execute_effect_teardown(effect2);
      if ((effect2.f & DESTROYED) !== 0) return;
      var teardown2 = update_reaction(effect2);
      effect2.teardown = typeof teardown2 === "function" ? teardown2 : null;
      if ((flags2 & (BRANCH_EFFECT | ROOT_EFFECT)) === 0) {
        effect2.wv = write_version;
      }
      if (dev_fallback_default && tracing_mode_flag && (effect2.f & DIRTY) !== 0 && effect2.edges !== null) {
        for (var dep of effect2.edges) {
          if (dep.set_during_effect) {
            dep.wv = increment_write_version();
            dep.set_during_effect = false;
          }
        }
      }
    } finally {
      active_effect = previous_effect;
      if (custom_renderers_flag) pop_renderer(previous_renderer);
      if (dev_fallback_default) {
        set_dev_current_component_function(previous_component_fn);
        set_dev_stack(previous_stack);
      }
    }
  }
  async function tick() {
    if (async_mode_flag) {
      return new Promise((f) => {
        if (typeof requestAnimationFrame === "function") {
          requestAnimationFrame(() => f());
        }
        setTimeout(() => f());
      });
    }
    await Promise.resolve();
    flushSync();
  }
  function get(signal) {
    var flags2 = signal.f;
    var is_derived = (flags2 & DERIVED) !== 0;
    var should_connect = false;
    captured_signals?.add(signal);
    var late_reader = null;
    var tracked = false;
    if (active_reaction !== null && !untracking) {
      var destroyed = active_effect !== null && (active_effect.f & DESTROYED) !== 0;
      if (!destroyed && (current_sources === null || !current_sources.has(signal))) {
        should_connect = is_derived && (signal.f & CONNECTED) === 0 && (active_reaction.f & CONNECTED) !== 0;
        var deps = active_reaction.deps;
        if ((active_reaction.f & REACTION_IS_UPDATING) !== 0) {
          if (signal.rv < read_start) {
            if (read_start !== 1) read_stack.push(signal.rv);
            signal.rv = read_end++;
            if (new_deps !== null) {
              new_deps.push(signal);
            } else if (deps === null || deps[signal.rv - read_start] !== signal) {
              new_deps = [signal];
            }
          }
          tracked = true;
        } else {
          late_reader = active_reaction;
          var edges = active_reaction.edges;
          if (edges === null || !includes.call(edges, signal)) {
            active_reaction.edges = edges === null ? [signal] : [...edges, signal];
          }
          add_reaction(signal, active_reaction);
        }
      }
    }
    if (dev_fallback_default) {
      if (!untracking && // By checking that no batch is active we filter out false positives.
      // reactivity_loss_tracker is only reset after a microtask, so if a flush happens
      // before that, we get warnings for things we shouldn't warn on.
      view_batch === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && // Another reaction can run before the tracker is cleared (e.g. an eager effect).
      // Reads tracked by that reaction aren't lost dependencies of the async expression.
      (active_reaction === null || (active_reaction.f & REACTION_IS_UPDATING) === 0) && (reactivity_loss_tracker.effect.f & REACTION_IS_UPDATING) === 0 && !reactivity_loss_tracker.effect_deps.has(signal)) {
        reactivity_loss_tracker.warned = true;
        await_reactivity_loss({ name: (
          /** @type {string} */
          signal.label
        ) });
        var trace2 = get_error("traced at");
        if (trace2) console.warn(trace2);
      }
      recent_async_deriveds.delete(signal);
      if (tracing_mode_flag && !untracking && tracing_expressions !== null && active_reaction !== null && tracing_expressions.reaction === active_reaction) {
        if (signal.trace) {
          signal.trace();
        } else {
          trace2 = get_error("traced at");
          if (trace2) {
            var entry = tracing_expressions.entries.get(signal);
            if (entry === void 0) {
              entry = { traces: [] };
              tracing_expressions.entries.set(signal, entry);
            }
            var last = entry.traces[entry.traces.length - 1];
            if (trace2.stack !== last?.stack) {
              entry.traces.push(trace2);
            }
          }
        }
      }
    }
    if (is_destroying_effect && !is_eager) {
      var held = teardown_view(signal);
      if (held !== void 0) {
        if (held.e) throw held.v;
        return held.v;
      }
    }
    var view;
    if (is_derived) {
      var derived3 = (
        /** @type {Derived} */
        signal
      );
      var is_new = (flags2 & REACTION_RAN) === 0 && derived3.edges === null;
      if (should_connect) {
        derived3.f |= CONNECTED;
      }
      if ((flags2 & CONNECTED) === 0 && !is_new) {
        var outermost = checked_deps === 0;
        if (outermost) {
          checked_deps = 1;
          read_stamp = next_mark_version();
        }
        try {
          if (batch_values === null) {
            update_derived(derived3);
          } else {
            view = get_view(derived3);
          }
        } finally {
          if (outermost) end_derived_checks();
          if (should_connect) {
            unfreeze_derived_effects(derived3);
            reconnect(derived3);
          }
        }
      } else if (batch_values === null) {
        update_derived(derived3);
      } else {
        view = get_view(derived3);
      }
      if (view !== void 0 && tracked) {
        var index2 = signal.rv - read_start;
        var versions = view_read_versions ??= new Array(index2 + 1);
        var seen = versions[index2];
        if (seen === void 0) versions[index2] = view.wv;
        else if (seen !== view.wv) versions[index2] = -1;
      }
    } else if (batch_values !== null) {
      view = batch_values.get(signal);
    }
    if (late_reader !== null) {
      record_late_read(late_reader, signal, view === void 0 ? signal.wv : view.wv);
    }
    if (view !== void 0 && view !== signal) {
      if (view.e) throw view.v;
      return view.v;
    }
    if ((signal.f & ERROR_VALUE) !== 0) {
      throw signal.v;
    }
    return signal.v;
  }
  function record_late_read(reaction, signal, version) {
    var run3 = run_of(reaction);
    var deps = run3.deps;
    if (run3.dv !== null && (deps === null || !includes.call(deps, signal))) {
      run3.deps = deps === null ? [signal] : [...deps, signal];
      run3.dv.push(version);
    }
  }
  function reconnect(derived3) {
    derived3.f |= CONNECTED;
    if (derived3.edges === null) return;
    for (const dep of derived3.edges) {
      add_reaction(dep, derived3);
      if ((dep.f & DERIVED) !== 0 && (dep.f & CONNECTED) === 0) {
        unfreeze_derived_effects(
          /** @type {Derived} */
          dep
        );
        reconnect(
          /** @type {Derived} */
          dep
        );
      }
    }
  }
  function store_teardown_run(deps, length, flags2, value, error) {
    var wv = 0;
    var skipped_deps = get_skipped_deps();
    for (var i = 0; i < length; i++) {
      var dep = i < skipped_deps ? (
        /** @type {Value[]} */
        deps[i]
      ) : (
        /** @type {Value[]} */
        new_deps[i - skipped_deps]
      );
      wv = Math.max(wv, teardown_version_of(dep));
    }
    teardown_run = {
      v: value,
      wv,
      e: error,
      assigned: (flags2 & ASSIGNED) !== 0
    };
  }
  function teardown_view(signal) {
    var written = signal.wv > teardown_version ? void 0 : teardown_context?.reverted_values.get(signal);
    if ((signal.f & DERIVED) === 0) return written;
    var derived3 = (
      /** @type {Derived} */
      signal
    );
    var cache2 = (teardown_context ?? push_teardown_context()).derived_cache ??= /* @__PURE__ */ new Map();
    var record = cache2.get(derived3);
    if (record !== void 0) return record;
    var held = written ?? batch_values?.get(derived3);
    var assigned = held === void 0 ? (derived3.f & ASSIGNED) !== 0 : held.assigned;
    var dv = held === void 0 && !assigned ? derived3.dv : null;
    var deps = derived3.deps ?? [];
    var holds = assigned || dv !== null;
    var length = dv?.length ?? deps.length;
    held ??= {
      v: derived3.v,
      wv: derived3.wv,
      e: (derived3.f & ERROR_VALUE) !== 0,
      assigned: (derived3.f & ASSIGNED) !== 0
    };
    for (var i = 0; holds && i < length; i++) {
      var version = teardown_version_of(deps[i]);
      holds = dv === null ? version <= held.wv : version === dv[i];
    }
    if (holds) {
      record = held;
    } else {
      execute_derived(derived3);
      record = teardown_run;
      if (held.wv < record.wv && !held.e && !record.e && derived3.equals.call(held, record.v)) {
        record.wv = held.wv;
      }
    }
    cache2.set(derived3, record);
    return record;
  }
  function teardown_version_of(signal) {
    return (teardown_view(signal) ?? batch_values?.get(signal) ?? signal).wv;
  }
  function untrack(fn) {
    var previous_untracking = untracking;
    try {
      untracking = true;
      return fn();
    } finally {
      untracking = previous_untracking;
    }
  }
  function deep_read_state(value) {
    if (typeof value !== "object" || !value || value instanceof EventTarget) {
      return;
    }
    if (STATE_SYMBOL in value) {
      deep_read(value);
    } else if (!Array.isArray(value)) {
      for (let key2 in value) {
        const prop2 = value[key2];
        if (typeof prop2 === "object" && prop2 && STATE_SYMBOL in prop2) {
          deep_read(prop2);
        }
      }
    }
  }
  function deep_read(value, visited = /* @__PURE__ */ new Set()) {
    if (typeof value === "object" && value !== null && // We don't want to traverse DOM elements
    !(value instanceof EventTarget) && !visited.has(value)) {
      visited.add(value);
      if (value instanceof Date) {
        value.getTime();
      }
      for (let key2 in value) {
        try {
          deep_read(value[key2], visited);
        } catch (e) {
        }
      }
      const proto = get_prototype_of(value);
      if (proto !== Object.prototype && proto !== Array.prototype && proto !== Map.prototype && proto !== Set.prototype && proto !== Date.prototype) {
        const descriptors = get_descriptors(proto);
        for (let key2 in descriptors) {
          const get3 = descriptors[key2].get;
          if (get3) {
            try {
              get3.call(value);
            } catch (e) {
            }
          }
        }
      }
    }
  }

  // ../../node_modules/svelte/src/internal/client/reactivity/effects.js
  function validate_effect(rune) {
    if (active_effect === null) {
      if (active_reaction === null) {
        effect_orphan({ rune });
      }
      effect_in_unowned_derived();
    }
    if (is_destroying_effect) {
      effect_in_teardown({ rune });
    }
  }
  function push_effect(effect2, parent_effect) {
    var parent_last = parent_effect.last;
    if (parent_last === null) {
      parent_effect.last = parent_effect.first = effect2;
    } else {
      parent_last.next = effect2;
      effect2.prev = parent_last;
      parent_effect.last = effect2;
    }
  }
  function create_effect(type, fn) {
    var parent = active_effect;
    if (dev_fallback_default) {
      while (parent !== null && (parent.f & EAGER_EFFECT) !== 0) {
        parent = parent.parent;
      }
    }
    if (parent !== null && (parent.f & INERT) !== 0) {
      type |= INERT;
    }
    var effect2 = {
      ctx: component_context,
      deps: null,
      dv: null,
      edges: null,
      nodes: null,
      f: type | DIRTY | CONNECTED,
      first: null,
      fn,
      last: null,
      next: null,
      parent,
      b: parent && parent.b,
      prev: null,
      teardown: null,
      wv: 0,
      ac: null,
      r: current_renderer
    };
    if (dev_fallback_default) {
      effect2.component_function = dev_current_component_function;
    }
    var e = effect2;
    if ((type & EFFECT) !== 0) {
      if (collected_effects !== null) {
        collected_effects.push(effect2);
      } else {
        Batch.ensure().schedule(effect2, DIRTY);
      }
    } else if (fn !== null) {
      try {
        update_effect(effect2);
      } catch (e2) {
        destroy_effect(effect2);
        throw e2;
      }
      if (e.edges === null && e.teardown === null && e.nodes === null && e.first === e.last && // either `null`, or a singular child
      (e.f & EFFECT_PRESERVED) === 0) {
        e = e.first;
        if ((type & BLOCK_EFFECT) !== 0 && (type & EFFECT_TRANSPARENT) !== 0 && e !== null) {
          e.f |= EFFECT_TRANSPARENT;
        }
      }
    }
    if (e !== null) {
      e.parent = parent;
      if (parent !== null) {
        push_effect(e, parent);
      }
      if (active_reaction !== null && (active_reaction.f & DERIVED) !== 0 && (type & ROOT_EFFECT) === 0) {
        var derived3 = (
          /** @type {Derived} */
          active_reaction
        );
        (derived3.effects ??= []).push(e);
      }
    }
    return effect2;
  }
  function effect_tracking() {
    return active_reaction !== null && !untracking;
  }
  function teardown(fn) {
    const effect2 = create_effect(0, null);
    set_signal_status(effect2, 0);
    effect2.teardown = fn;
    return effect2;
  }
  function user_effect(fn) {
    validate_effect("$effect");
    if (dev_fallback_default) {
      define_property(fn, "name", {
        value: "$effect"
      });
    }
    var flags2 = (
      /** @type {Effect} */
      active_effect.f
    );
    var defer = !active_reaction && (flags2 & BRANCH_EFFECT) !== 0 && component_context !== null && !component_context.i;
    if (defer) {
      var context = (
        /** @type {ComponentContext} */
        component_context
      );
      (context.e ??= []).push(fn);
    } else {
      return create_user_effect(fn);
    }
  }
  function create_user_effect(fn) {
    return create_effect(EFFECT, fn);
  }
  function user_pre_effect(fn) {
    validate_effect("$effect.pre");
    if (dev_fallback_default) {
      define_property(fn, "name", {
        value: "$effect.pre"
      });
    }
    return create_effect(0, fn);
  }
  var eager_effects_used = false;
  function effect_root(fn) {
    Batch.ensure();
    const effect2 = create_effect(ROOT_EFFECT | EFFECT_PRESERVED, fn);
    return () => {
      destroy_effect(effect2);
    };
  }
  function component_root(fn) {
    Batch.ensure();
    const effect2 = create_effect(ROOT_EFFECT | EFFECT_PRESERVED, fn);
    return (options = {}) => {
      return new Promise((fulfil) => {
        if (options.outro) {
          pause_effect(effect2, () => {
            destroy_effect(effect2);
            fulfil(void 0);
          });
        } else {
          destroy_effect(effect2);
          fulfil(void 0);
        }
      });
    };
  }
  function effect(fn) {
    return create_effect(EFFECT, fn);
  }
  function legacy_pre_effect(deps, fn) {
    var context = (
      /** @type {ComponentContextLegacy} */
      component_context
    );
    var token = { effect: null, ran: false, deps };
    context.l.$.push(token);
    token.effect = render_effect(() => {
      deps();
      if (token.ran) return;
      token.ran = true;
      var effect2 = (
        /** @type {Effect} */
        active_effect
      );
      try {
        set_active_effect(effect2.parent);
        untrack(fn);
      } finally {
        set_active_effect(effect2);
      }
    });
  }
  function legacy_pre_effect_reset() {
    var context = (
      /** @type {ComponentContextLegacy} */
      component_context
    );
    render_effect(() => {
      for (var token of context.l.$) {
        token.deps();
        var effect2 = token.effect;
        if ((effect2.f & (DIRTY | MAYBE_DIRTY)) === 0 && effect2.edges !== null) {
          set_signal_status(effect2, MAYBE_DIRTY);
        }
        if (is_dirty(effect2)) {
          update_effect(effect2);
        }
        token.ran = false;
      }
    });
  }
  function async_effect(fn) {
    return create_effect(ASYNC | EFFECT_PRESERVED, fn);
  }
  function render_effect(fn, flags2 = 0) {
    return create_effect(flags2, fn);
  }
  function template_effect(fn, sync = [], async2 = [], blockers = []) {
    flatten(blockers, sync, async2, (values) => {
      create_effect(0, () => {
        fn(...values.map(get));
      });
    });
  }
  function block(fn, flags2 = 0) {
    var effect2 = create_effect(BLOCK_EFFECT | flags2, fn);
    if (dev_fallback_default) {
      effect2.dev_stack = dev_stack;
    }
    return effect2;
  }
  function branch(fn) {
    return create_effect(BRANCH_EFFECT | EFFECT_PRESERVED, fn);
  }
  function execute_effect_teardown(effect2) {
    var teardown2 = effect2.teardown;
    if (teardown2 !== null) {
      effect2.teardown = null;
      const previously_destroying_effect = is_destroying_effect;
      const previous_teardown_version = teardown_version;
      const previous_teardown_context = teardown_context;
      const previous_reaction = active_reaction;
      set_is_destroying_effect(true);
      set_active_reaction(null);
      try {
        teardown2.call(null);
      } catch (error) {
        invoke_error_boundary(error, effect2.parent);
      } finally {
        set_is_destroying_effect(previously_destroying_effect, previous_teardown_version);
        set_teardown_context(previous_teardown_context);
        set_active_reaction(previous_reaction);
      }
    }
  }
  function destroy_effect_children(signal, remove_dom = false, after = null) {
    var effect2 = after === null ? signal.first : after.next;
    if (after === null) signal.first = signal.last = null;
    while (effect2 !== null) {
      abort_all(effect2);
      var next2 = effect2.next;
      if ((effect2.f & ROOT_EFFECT) !== 0) {
        if (after !== null) unlink_effect(effect2);
        detach_root_effect(effect2);
      } else {
        destroy_effect(effect2, remove_dom);
      }
      effect2 = next2;
    }
  }
  function destroy_block_effect_children(signal) {
    var effect2 = signal.first;
    while (effect2 !== null) {
      var next2 = effect2.next;
      if ((effect2.f & ROOT_EFFECT) !== 0) {
        unlink_effect(effect2);
        detach_root_effect(effect2);
      } else if ((effect2.f & BRANCH_EFFECT) === 0) {
        destroy_effect(effect2);
      }
      effect2 = next2;
    }
  }
  function detach_root_effect(effect2) {
    effect2.parent = effect2.prev = effect2.next = null;
    enqueue_detached_root(effect2);
  }
  function destroy_effect(effect2, remove_dom = true) {
    var removed = false;
    var previous_renderer = custom_renderers_flag ? push_renderer(effect2.r) : null;
    try {
      if (remove_dom && effect2.nodes !== null && effect2.nodes.end !== null) {
        remove_effect_dom(
          effect2.nodes.start,
          /** @type {TemplateNode} */
          effect2.nodes.end
        );
        removed = true;
      }
      effect2.f |= DESTROYING;
      destroy_effect_children(effect2, remove_dom && !removed);
      remove_reactions(effect2);
      var transitions = effect2.nodes && effect2.nodes.t;
      if (transitions !== null) {
        for (const transition2 of transitions) {
          transition2.stop();
        }
      }
      execute_effect_teardown(effect2);
    } finally {
      if (custom_renderers_flag) pop_renderer(previous_renderer);
    }
    effect2.f ^= DESTROYING;
    effect2.f |= DESTROYED;
    var parent = effect2.parent;
    if (parent !== null && parent.first !== null) {
      unlink_effect(effect2);
    }
    if (dev_fallback_default) {
      effect2.component_function = null;
    }
    effect2.next = effect2.prev = effect2.teardown = effect2.ctx = effect2.deps = effect2.dv = effect2.edges = effect2.fn = effect2.nodes = effect2.ac = effect2.b = effect2.r = null;
  }
  function remove_effect_dom(node, end) {
    while (node !== null) {
      var next2 = node === end ? null : get_next_sibling(node);
      remove_node(
        /** @type {ChildNode} */
        node
      );
      node = next2;
    }
  }
  function unlink_effect(effect2) {
    var parent = effect2.parent;
    var prev = effect2.prev;
    var next2 = effect2.next;
    if (prev !== null) prev.next = next2;
    if (next2 !== null) next2.prev = prev;
    if (parent !== null) {
      if (parent.first === effect2) parent.first = next2;
      if (parent.last === effect2) parent.last = prev;
    }
    effect2.prev = effect2.next = null;
  }
  function pause_effect(effect2, callback, destroy = true) {
    var transitions = [];
    effect2.f |= PAUSED;
    pause_children(effect2, transitions, true);
    var fn = () => {
      if (destroy) destroy_effect(effect2);
      if (callback) callback();
    };
    var remaining = transitions.length;
    if (remaining > 0) {
      var context = teardown_context;
      var check = () => {
        if (!--remaining) {
          var previous_context = teardown_context;
          try {
            if (context) {
              context.derived_cache?.clear();
              set_teardown_context(context);
            }
            fn();
          } finally {
            if (context) set_teardown_context(previous_context);
          }
        }
      };
      for (var transition2 of transitions) {
        transition2.out(check);
      }
    } else {
      fn();
    }
  }
  function pause_children(effect2, transitions, local) {
    if ((effect2.f & INERT) !== 0) return;
    effect2.f ^= INERT;
    var t = effect2.nodes && effect2.nodes.t;
    if (t !== null) {
      for (const transition2 of t) {
        if (transition2.is_global || local) {
          transitions.push(transition2);
        }
      }
    }
    var child2 = effect2.first;
    while (child2 !== null) {
      var sibling2 = child2.next;
      if ((child2.f & (ROOT_EFFECT | EFFECT_OFFSCREEN)) === 0) {
        var transparent = (child2.f & EFFECT_TRANSPARENT) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (child2.f & BRANCH_EFFECT) !== 0 && (effect2.f & BLOCK_EFFECT) !== 0;
        pause_children(child2, transitions, transparent ? local : false);
      }
      child2 = sibling2;
    }
  }
  function resume_effect(effect2) {
    if ((effect2.f & (PAUSED | INERT)) === 0) return;
    var intro = (effect2.f & EFFECT_OFFSCREEN) === 0;
    if (intro) effect2.f &= ~PAUSED;
    resume_children(effect2, true, intro);
  }
  function resume_children(effect2, local, intro) {
    effect2.f &= ~INERT;
    var needs_reveal = async_mode_flag && (effect2.f & BOUNDARY_EFFECT) !== 0 && effect2.b?.is_pending;
    if ((effect2.f & (DIRTY | MAYBE_DIRTY)) !== 0 || needs_reveal) {
      Batch.ensure().schedule(effect2, MAYBE_DIRTY);
    }
    var child2 = effect2.first;
    while (child2 !== null) {
      var sibling2 = child2.next;
      var transparent = (child2.f & EFFECT_TRANSPARENT) !== 0 || (child2.f & BRANCH_EFFECT) !== 0;
      if ((child2.f & (PAUSED | ROOT_EFFECT | EFFECT_OFFSCREEN)) === 0) {
        resume_children(child2, transparent ? local : false, intro);
      }
      child2 = sibling2;
    }
    var t = effect2.nodes && effect2.nodes.t;
    if (intro && t !== null) {
      for (const transition2 of t) {
        if (transition2.is_global || local) {
          transition2.in();
        }
      }
    }
  }
  function move_effect(effect2, fragment) {
    if (!effect2.nodes) return;
    var previous_renderer = custom_renderers_flag ? push_renderer(effect2.r) : null;
    try {
      var node = effect2.nodes.start;
      var end = effect2.nodes.end;
      while (node !== null) {
        var next2 = node === end ? null : get_next_sibling(node);
        append_child(fragment, node);
        node = next2;
      }
    } finally {
      if (custom_renderers_flag) pop_renderer(previous_renderer);
    }
  }

  // ../../node_modules/svelte/src/store/utils.js
  function subscribe_to_store(store, run3, invalidate) {
    if (store == null) {
      run3(void 0);
      if (invalidate) invalidate(void 0);
      return noop;
    }
    const unsub = untrack(
      () => store.subscribe(
        run3,
        // @ts-expect-error
        invalidate
      )
    );
    return unsub.unsubscribe ? () => unsub.unsubscribe() : unsub;
  }

  // ../../node_modules/svelte/src/store/shared/index.js
  var subscriber_queue = [];
  function readable(value, start) {
    return {
      subscribe: writable(value, start).subscribe
    };
  }
  function writable(value, start = noop) {
    let stop = null;
    const subscribers = /* @__PURE__ */ new Set();
    function set2(new_value) {
      if (safe_not_equal(value, new_value)) {
        value = new_value;
        if (stop) {
          const run_queue = !subscriber_queue.length;
          for (const subscriber of subscribers) {
            subscriber[1]();
            subscriber_queue.push(subscriber, value);
          }
          if (run_queue) {
            for (let i = 0; i < subscriber_queue.length; i += 2) {
              subscriber_queue[i][0](subscriber_queue[i + 1]);
            }
            subscriber_queue.length = 0;
          }
        }
      }
    }
    function update2(fn) {
      set2(fn(
        /** @type {T} */
        value
      ));
    }
    function subscribe(run3, invalidate = noop) {
      const subscriber = [run3, invalidate];
      subscribers.add(subscriber);
      if (subscribers.size === 1) {
        stop = start(set2, update2) || noop;
      }
      run3(
        /** @type {T} */
        value
      );
      return () => {
        subscribers.delete(subscriber);
        if (subscribers.size === 0 && stop) {
          const cleanup = stop;
          stop = null;
          cleanup();
        }
      };
    }
    return { set: set2, update: update2, subscribe };
  }
  function derived2(stores, fn, initial_value) {
    const single = !Array.isArray(stores);
    const stores_array = single ? [stores] : stores;
    if (!stores_array.every(Boolean)) {
      throw new Error("derived() expects stores as input, got a falsy value");
    }
    const auto = fn.length < 2;
    return readable(initial_value, (set2, update2) => {
      let started = false;
      const values = [];
      let pending3 = 0;
      let cleanup = noop;
      const sync = () => {
        if (pending3) {
          return;
        }
        cleanup();
        const result = fn(single ? values[0] : values, set2, update2);
        if (auto) {
          set2(result);
        } else {
          cleanup = typeof result === "function" ? result : noop;
        }
      };
      const unsubscribers = stores_array.map(
        (store, i) => subscribe_to_store(
          store,
          (value) => {
            values[i] = value;
            pending3 &= ~(1 << i);
            if (started) {
              sync();
            }
          },
          () => {
            pending3 |= 1 << i;
          }
        )
      );
      started = true;
      sync();
      return function stop() {
        run_all(unsubscribers);
        cleanup();
        started = false;
      };
    });
  }
  function get2(store) {
    let value;
    subscribe_to_store(store, (_) => value = _)();
    return value;
  }

  // defaultColorCoding.json
  var defaultColorCoding_default = [
    {
      id: "basic",
      name: "Basic",
      elements: [
        {
          id: "defences",
          name: "Defences",
          elements: [
            {
              id: "def-es",
              name: "Energy Shield",
              color: "#7EEBEB",
              keywords: ["energy shield", "es"]
            },
            {
              id: "def-ev",
              name: "Evasion",
              color: "#30EB6E",
              keywords: ["evasion", "evasion rating", "ev"]
            },
            {
              id: "def-ar",
              name: "Armour",
              color: "#e75e3f",
              keywords: ["armour", "ar"]
            },
            {
              id: "def-global-def",
              name: "Global Defences",
              color: "#A88F67",
              keywords: [
                "global defences",
                "base defence percentile",
                "defences modifiers",
                "defence modifiers",
                "defences"
              ]
            }
          ]
        },
        {
          id: "def-resources",
          name: "Resources",
          elements: [
            {
              id: "def-life",
              name: "Life",
              color: "#CF4A2D",
              keywords: ["life"]
            },
            {
              id: "def-mana",
              name: "Mana",
              color: "#6868EB",
              keywords: ["mana"]
            },
            {
              id: "def-spirit",
              name: "Spirit",
              color: "#EBEB6E",
              keywords: ["spirit"]
            },
            {
              id: "def-dps",
              name: "DPS",
              color: "#E22626",
              keywords: ["dps"]
            }
          ]
        },
        {
          id: "attributes",
          name: "Attributes",
          elements: [
            {
              id: "def-str",
              name: "Strength",
              color: "#CF4A2D",
              keywords: ["strength", "str"]
            },
            {
              id: "def-dex",
              name: "Dexterity",
              color: "#65E465",
              keywords: ["dexterity", "dex"]
            },
            {
              id: "def-int",
              name: "Intelligence",
              color: "#6868EB",
              keywords: ["intelligence", "int"]
            }
          ]
        },
        {
          id: "types",
          name: "Types",
          elements: [
            {
              id: "def-attack",
              name: "Attack",
              color: "#DA814D",
              keywords: [
                "attack damage",
                "attacks",
                "attack modifiers",
                "attack skills",
                "attack"
              ]
            },
            {
              id: "def-physical",
              name: "Physical",
              color: "#C79D93",
              keywords: [
                "physical resistance",
                "physical damage",
                "physical spell skills",
                "physical skills",
                "physical gems",
                "physical modifiers",
                "extra physical",
                "physical",
                "pdps"
              ]
            },
            {
              id: "def-lightning",
              name: "Lightning",
              color: "#ffd700",
              keywords: [
                "lightning resistance",
                "lightning damage",
                "lightning spell skills",
                "lightning skills",
                "lightning gems",
                "lightning modifiers",
                "extra lightning",
                "lightning"
              ]
            },
            {
              id: "def-fire",
              name: "Fire",
              color: "#960000",
              keywords: [
                "fire resistance",
                "fire damage",
                "fire spell skills",
                "fire skills",
                "fire gems",
                "fire modifiers",
                "extra fire",
                "fire"
              ]
            },
            {
              id: "def-cold",
              name: "Cold",
              color: "#366492",
              keywords: [
                "cold resistance",
                "cold damage",
                "cold spell skills",
                "cold skills",
                "cold gems",
                "cold modifiers",
                "extra cold",
                "cold"
              ]
            },
            {
              id: "def-chaos",
              name: "Chaos",
              color: "#d02090",
              keywords: [
                "chaos resistances",
                "chaos resistance",
                "chaos damage",
                "chaos spell skills",
                "chaos skills",
                "chaos gems",
                "chaos modifiers",
                "extra chaos"
              ]
            },
            {
              id: "def-critical",
              name: "Critical",
              color: "#B2A7D6",
              keywords: [
                "global critical strike change",
                "critical strike change",
                "global critical strike multiplier",
                "critical strike multiplier",
                "critical hit chance",
                "critical spell damage bonus",
                "critical damage bonus",
                "critical hits",
                "critical hit",
                "critical modifiers",
                "critical"
              ]
            },
            {
              id: "def-speed",
              name: "Speed",
              color: "#CFEEA5",
              keywords: [
                "cast speed",
                "action speed",
                "attack speed",
                "speed modifiers",
                "movement speed",
                "attacks per second"
              ]
            },
            {
              id: "def-crafted",
              name: "Crafted",
              color: "#FFFFFF",
              keywords: [
                "crafted modifiers",
                "crafted prefix modifiers",
                "crafted suffix modifiers"
              ]
            }
          ]
        }
      ]
    },
    {
      id: "rarities",
      name: "Rarities",
      elements: [
        {
          id: "def-unique",
          name: "Unique",
          color: "#af6025",
          keywords: [
            "unique map boss",
            "unique enemy",
            "unique boss",
            "unique enemies",
            "unique bosses",
            "non-unique",
            "unique monster",
            "unique monsters",
            "unique modifiers",
            "unique modifier",
            "unique",
            "rogue exile",
            "rogue exiles"
          ]
        },
        {
          id: "def-rare",
          name: "Rare",
          color: "#ffff77",
          keywords: [
            "rare enemy",
            "rare enemies",
            "rare monsters",
            "rare monster",
            "rare modifiers",
            "rare modifier",
            "rare"
          ]
        },
        {
          id: "def-magic",
          name: "Magic",
          color: "#8888ff",
          keywords: [
            "magic enemy",
            "magic enemies",
            "magic monsters",
            "magic monster",
            "magic"
          ]
        }
      ]
    },
    {
      id: "mechanics",
      name: "Mechanics",
      elements: [
        {
          id: "def-abyss-desecrated",
          name: "Abyss & Desecrated",
          elements: [
            {
              id: "def-abyss",
              name: "Abyss",
              color: "#72A90A",
              keywords: [
                "kurgal",
                "amanamu",
                "ulaman",
                "kulemak",
                "tecrod",
                "abyss",
                "abysses",
                "abyssal pits",
                "abyssal depths",
                "abyssal",
                "unrevealed modifiers",
                "unrevealed prefix modifiers",
                "unrevealed suffix modifiers",
                "unrevealed",
                "desecrated modifiers",
                "desecrated prefix modifiers",
                "desecrated suffix modifiers",
                "desecrated"
              ]
            }
          ]
        },
        {
          id: "def-ritual-group",
          name: "Ritual",
          elements: [
            {
              id: "def-ritual",
              name: "Ritual",
              color: "#810914",
              keywords: ["ritual"]
            }
          ]
        }
      ]
    }
  ];

  // stat_group_presets.json
  var stat_group_presets_default = [
    {
      id: "9121e49c-e5ba-4379-bbdd-3841c01b4829",
      name: "non-hybrid Phys",
      game: "any",
      groups: [
        {
          id: "stat_group_1792357814280",
          type: "and",
          filters: [
            {
              id: "explicit.stat_1509134228",
              text: "#% increased Physical Damage",
              value: {}
            }
          ]
        },
        {
          id: "stat_group_1792357851295",
          type: "not",
          filters: [
            {
              id: "explicit.stat_691932474",
              text: "# to Accuracy Rating (Local)",
              value: {}
            }
          ]
        }
      ]
    },
    {
      id: "c594c8b4-d596-4516-bb3c-394e1bfe875e",
      name: "Resist SUM",
      game: "any",
      groups: [
        {
          id: "stat_group_1792355545908",
          type: "weight2",
          filters: [
            {
              id: "explicit.stat_4220027924",
              text: "#% to Cold Resistance",
              value: {}
            },
            {
              id: "explicit.stat_3372524247",
              text: "#% to Fire Resistance",
              value: {}
            },
            {
              id: "explicit.stat_1671376347",
              text: "#% to Lightning Resistance",
              value: {}
            },
            {
              id: "explicit.stat_2923486259",
              text: "#% to Chaos Resistance",
              value: {
                weight: "1.66"
              }
            },
            {
              id: "explicit.stat_2901986750",
              text: "#% to all Elemental Resistances",
              value: {
                weight: "3"
              }
            },
            {
              id: "implicit.stat_2923486259",
              text: "#% to Chaos Resistance",
              value: {
                weight: "1.66"
              }
            },
            {
              id: "implicit.stat_2901986750",
              text: "#% to all Elemental Resistances",
              value: {
                weight: "3"
              }
            },
            {
              id: "implicit.stat_4220027924",
              text: "#% to Cold Resistance",
              value: {}
            },
            {
              id: "implicit.stat_1671376347",
              text: "#% to Lightning Resistance",
              value: {}
            },
            {
              id: "implicit.stat_3372524247",
              text: "#% to Fire Resistance",
              value: {}
            }
          ]
        }
      ]
    },
    {
      id: "d502934b-9a04-4bb2-b7a6-4fb08d9724a9",
      name: "Attack Flats",
      game: "any",
      groups: [
        {
          id: "stat_group_1792357992357",
          type: "weight2",
          filters: [
            {
              id: "explicit.stat_3032590688",
              text: "Adds # to # Physical Damage to Attacks",
              value: {}
            },
            {
              id: "explicit.stat_4067062424",
              text: "Adds # to # Cold damage to Attacks",
              value: {}
            },
            {
              id: "explicit.stat_1754445556",
              text: "Adds # to # Lightning damage to Attacks",
              value: {}
            },
            {
              id: "explicit.stat_1573130764",
              text: "Adds # to # Fire damage to Attacks",
              value: {}
            },
            {
              id: "explicit.stat_674553446",
              text: "Adds # to # Chaos Damage to Attacks",
              value: {}
            },
            {
              id: "explicit.stat_1662717006",
              text: "Adds # to # Cold Damage to Spells and Attacks",
              value: {}
            },
            {
              id: "explicit.stat_2885144362",
              text: "Adds # to # Lightning Damage to Spells and Attacks",
              value: {}
            },
            {
              id: "explicit.stat_3964634628",
              text: "Adds # to # Fire Damage to Spells and Attacks",
              value: {}
            }
          ]
        }
      ]
    },
    {
      id: "5ceffe9e-fe09-48be-8382-6d57b7e9f061",
      name: "Spell Flats",
      game: "poe",
      groups: [
        {
          id: "stat_group_1793047783869",
          type: "weight2",
          filters: [
            {
              id: "explicit.stat_2831165374",
              text: "Adds # to # Lightning Damage to Spells",
              value: {}
            },
            {
              id: "explicit.stat_1133016593",
              text: "Adds # to # Fire Damage to Spells",
              value: {}
            },
            {
              id: "explicit.stat_2469416729",
              text: "Adds # to # Cold Damage to Spells",
              value: {}
            },
            {
              id: "explicit.stat_2300399854",
              text: "Adds # to # Chaos Damage to Spells",
              value: {}
            },
            {
              id: "explicit.stat_1662717006",
              text: "Adds # to # Cold Damage to Spells and Attacks",
              value: {}
            },
            {
              id: "explicit.stat_2885144362",
              text: "Adds # to # Lightning Damage to Spells and Attacks",
              value: {}
            },
            {
              id: "explicit.stat_3964634628",
              text: "Adds # to # Fire Damage to Spells and Attacks",
              value: {}
            },
            {
              id: "explicit.stat_2435536961",
              text: "Adds # to # Physical Damage to Spells",
              value: {}
            }
          ]
        }
      ]
    }
  ];

  // storage.js
  var db = browser.storage.local;
  async function invoke(cmd, data) {
    switch (cmd) {
      case "get_stat_color_configs":
        return { defaults: defaultColorCoding_default, ...await db.get(["disabledIds", "custom"]) };
      case "get_stat_group_presets":
        return (await db.get("presets")).presets ?? stat_group_presets_default;
      case "save_custom_stat_colors":
      case "save_disabled_default_stat_colors":
      case "save_stat_group_presets":
        return db.set(data);
      case "set_color_coding":
        return Lens.setStats(data.enabled);
      default:
        throw Error("Unsupported settings operation");
    }
  }
  async function emit() {
  }
  async function listen() {
  }

  // lib/trade/statColors.ts
  var isGroup = (n) => "elements" in n;
  var statColorCodingEnabled = writable(true);
  var defaultNodesStore = writable([]);
  var disabledIdsStore = writable([]);
  var customNodesStore = writable([]);
  var colorSaveError = writable(null);
  var normKw = (k) => k.trim().toLowerCase();
  var keywordKey = (ruleId, kw) => `${ruleId}::${normKw(kw)}`;
  function flattenNodes(nodes, disabled = /* @__PURE__ */ new Set()) {
    const out = [];
    for (const node of nodes) {
      if (disabled.has(node.id)) continue;
      if (isGroup(node)) {
        out.push(...flattenNodes(node.elements, disabled));
      } else {
        const keywords = node.keywords.map(normKw).filter(Boolean).filter((k) => !disabled.has(keywordKey(node.id, k)));
        if (keywords.length) {
          out.push({ ruleId: node.id, keywords, color: node.color || "#ffffff" });
        }
      }
    }
    return out;
  }
  var statKeywordColorsStore = derived2(
    [
      statColorCodingEnabled,
      customNodesStore,
      defaultNodesStore,
      disabledIdsStore
    ],
    ([$enabled, $custom, $defaults, $disabled]) => {
      if (!$enabled) return [];
      const off = new Set($disabled);
      return [...flattenNodes($custom, off), ...flattenNodes($defaults, off)];
    }
  );
  var STAT_KEYWORD_COLORS = [];
  statKeywordColorsStore.subscribe((list) => {
    STAT_KEYWORD_COLORS.splice(0, STAT_KEYWORD_COLORS.length, ...list);
  });
  var escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function buildMatcher(rules) {
    const lookup = /* @__PURE__ */ new Map();
    for (const r of rules) {
      for (const k of r.keywords) {
        if (!lookup.has(k)) lookup.set(k, { color: r.color, ruleId: r.ruleId });
      }
    }
    if (!lookup.size) return { regex: null, lookup };
    const alt = [...lookup.keys()].sort((a, b) => b.length - a.length).map(escapeRegExp).join("|");
    return {
      regex: new RegExp(`(?<![\\p{L}\\p{N}])(?:${alt})(?![\\p{L}\\p{N}])`, "giu"),
      lookup
    };
  }
  var statColorMatcher = derived2(statKeywordColorsStore, buildMatcher);
  function colorize(text2, m) {
    if (!m.regex || !text2) return [{ text: text2 }];
    const out = [];
    let last = 0;
    for (const match of text2.matchAll(m.regex)) {
      const start = match.index ?? 0;
      const key2 = match[0].toLowerCase();
      const hit = m.lookup.get(key2);
      if (!hit) continue;
      if (start > last) out.push({ text: text2.slice(last, start) });
      out.push({
        text: match[0],
        color: hit.color,
        ruleId: hit.ruleId,
        keyword: key2
      });
      last = start + match[0].length;
    }
    if (last < text2.length) out.push({ text: text2.slice(last) });
    return out;
  }
  var newId = () => crypto.randomUUID();
  var DEFAULT_RULE_NAME = "New rule";
  var createRule = () => ({
    id: newId(),
    name: DEFAULT_RULE_NAME,
    color: "#7EEBEB",
    keywords: []
  });
  var createGroup = () => ({
    id: newId(),
    name: "New group",
    elements: []
  });
  function findNode(nodes, id) {
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (n.id === id) return { list: nodes, index: i };
      if (isGroup(n)) {
        const hit = findNode(n.elements, id);
        if (hit) return hit;
      }
    }
    return null;
  }
  function removeNode(nodes, id) {
    const hit = findNode(nodes, id);
    if (hit) hit.list.splice(hit.index, 1);
  }
  function moveNode(nodes, id, dir) {
    const hit = findNode(nodes, id);
    if (!hit) return;
    const j = hit.index + dir;
    if (j < 0 || j >= hit.list.length) return;
    [hit.list[hit.index], hit.list[j]] = [hit.list[j], hit.list[hit.index]];
  }
  var instanceId = newId();
  var syncListenerInitialized = false;
  async function ensureCrossWindowSync() {
    if (syncListenerInitialized || typeof window === "undefined") return;
    syncListenerInitialized = true;
    try {
      await listen("stat-colors-updated", async (event2) => {
        if (event2.payload?.source === instanceId) return;
        await loadStatColorConfigsFromDisk(false);
      });
      await listen("color-coding-toggled", (event2) => {
        if (typeof event2.payload?.enabled === "boolean") {
          statColorCodingEnabled.set(event2.payload.enabled);
        }
      });
    } catch {
    }
  }
  var notifyUpdated = () => emit("stat-colors-updated", { source: instanceId }).catch(() => {
  });
  async function loadStatColorConfigsFromDisk(setupListener = true) {
    if (setupListener) await ensureCrossWindowSync();
    try {
      const bundle = await invoke("get_stat_color_configs");
      defaultNodesStore.set(bundle.defaults ?? []);
      disabledIdsStore.set(bundle.disabledIds ?? []);
      customNodesStore.set(bundle.custom ?? []);
      history.length = 0;
      canUndoCustom.set(false);
      colorSaveError.set(null);
    } catch (err) {
      console.error("Failed to load stat color configs:", err);
      colorSaveError.set(`Failed to load color rules: ${err}`);
    }
  }
  async function toggleDefault(id) {
    const current = get2(disabledIdsStore);
    const next2 = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    await saveDisabled(next2);
  }
  async function saveDisabled(ids) {
    disabledIdsStore.set(ids);
    try {
      await invoke("save_disabled_default_stat_colors", { disabledIds: ids });
      colorSaveError.set(null);
      await notifyUpdated();
    } catch (err) {
      colorSaveError.set(`Failed to save default toggles: ${err}`);
    }
  }
  var history = [];
  var lastKey;
  var lastAt = 0;
  var saveTimer;
  var canUndoCustom = writable(false);
  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveTimer = void 0;
      void persistCustom();
    }, 200);
  }
  function mutateCustom(fn, coalesce) {
    const current = get2(customNodesStore);
    const now = Date.now();
    if (!(coalesce && coalesce === lastKey && now - lastAt < 800)) {
      history.push(structuredClone(current));
      if (history.length > 50) history.shift();
    }
    lastKey = coalesce;
    lastAt = now;
    const draft = structuredClone(current);
    fn(draft);
    customNodesStore.set(draft);
    canUndoCustom.set(true);
    scheduleSave();
  }
  function undoCustom() {
    const prev = history.pop();
    if (!prev) return false;
    lastKey = void 0;
    customNodesStore.set(prev);
    canUndoCustom.set(history.length > 0);
    scheduleSave();
    return true;
  }
  function copyRuleToCustom(rule) {
    const copy = {
      id: newId(),
      name: rule.name,
      color: rule.color,
      keywords: [...rule.keywords]
    };
    mutateCustom((d) => d.unshift(copy));
    return copy.id;
  }
  async function persistCustom() {
    try {
      await invoke("save_custom_stat_colors", { custom: get2(customNodesStore) });
      colorSaveError.set(null);
      await notifyUpdated();
    } catch (err) {
      colorSaveError.set(`Failed to save custom rules: ${err}`);
    }
  }
  async function flushCustomSave() {
    if (saveTimer === void 0) return;
    clearTimeout(saveTimer);
    saveTimer = void 0;
    await persistCustom();
  }
  async function setStatColorCodingEnabled(enabled) {
    statColorCodingEnabled.set(enabled);
    await invoke("set_color_coding", { enabled });
    await emit("color-coding-toggled", { enabled }).catch(() => {
    });
  }

  // lib/trade/pricing.ts
  var POE1_TARGETS = [
    "chaos",
    "divine",
    "alch",
    "exalted",
    "alt",
    "mirror",
    "chrome",
    "blessed",
    "fusing",
    "jewellers",
    "regal",
    "vaal",
    "chance",
    "annul",
    "aug",
    "regret",
    "scour",
    "transmute",
    "wisdom",
    "fracturing-orb",
    "portal",
    "scrap",
    "whetstone",
    "gcp",
    "bauble",
    "offer"
  ];
  var POE2_TARGETS = [
    "exalted",
    "greater-exalted-orb",
    "perfect-exalted-orb",
    "divine",
    "chaos",
    "greater-chaos-orb",
    "perfect-chaos-orb",
    "alch",
    "annul",
    "regal",
    "greater-regal-orb",
    "perfect-regal-orb",
    "transmute",
    "greater-orb-of-transmutation",
    "perfect-orb-of-transmutation",
    "aug",
    "greater-orb-of-augmentation",
    "perfect-orb-of-augmentation",
    "chance",
    "vaal",
    "artificers",
    "fracturing-orb",
    "mirror",
    "wisdom"
  ];
  var preferDirectExchange = writable(false);
  var tadedExchangeRatios = writable(true);
  var rawPrices = writable({
    pc: {},
    poe2: {},
    xbox: {},
    sony: {}
  });
  var LIFETIME_OPTIONS = [
    { id: "1h", label: "Clear after 1 hour", ms: 36e5 },
    { id: "2h", label: "Clear after 2 hours", ms: 2 * 36e5 },
    { id: "6h", label: "Clear after 6 hours", ms: 6 * 36e5 },
    { id: "12h", label: "Clear after 12 hours", ms: 12 * 36e5 },
    { id: "1d", label: "Clear after 1 day", ms: 24 * 36e5 },
    { id: "2d", label: "Clear after 2 days", ms: 48 * 36e5 },
    { id: "4d", label: "Clear after 4 days", ms: 96 * 36e5 },
    { id: "1w", label: "Clear after 1 week", ms: 168 * 36e5 },
    { id: "never", label: "Never", ms: null }
  ];
  var DEFAULT_LIFETIME = "1d";
  var RATIO_MODES = ["vol", "buy", "sell"];
  function lifetimeExpiry(id, from = Date.now()) {
    const ms = LIFETIME_OPTIONS.find((o) => o.id === id)?.ms ?? null;
    return ms === null ? null : from + ms;
  }
  function isLive(r, now = Date.now()) {
    return !!r && r.h > 0 && r.w > 0 && (r.expires === null || r.expires > now);
  }
  function pruneUserRatios(map, now = Date.now()) {
    const next2 = structuredClone(map);
    let changed = false;
    for (const realm of ["pc", "poe2", "xbox", "sony"]) {
      for (const [leagueId, pairs] of Object.entries(next2[realm])) {
        for (const [key2, modes] of Object.entries(pairs)) {
          for (const m of RATIO_MODES) {
            if (modes[m] && !isLive(modes[m], now)) {
              delete modes[m];
              changed = true;
            }
          }
          if (Object.keys(modes).length === 0) delete pairs[key2];
        }
        if (Object.keys(pairs).length === 0) delete next2[realm][leagueId];
      }
    }
    return { next: next2, changed };
  }
  var userRatios = writable({ pc: {}, poe2: {}, xbox: {}, sony: {} });
  function prune() {
    const { next: next2, changed } = pruneUserRatios(get2(userRatios));
    if (changed) userRatios.set(next2);
  }
  function mutateUserRatios(fn) {
    userRatios.update((s) => {
      const draft = structuredClone(s);
      fn(draft);
      return pruneUserRatios(draft).next;
    });
  }
  function ratioModeFor(from, to, useTradedVol) {
    const { key: key2, flipped } = makePairKey(from, to);
    const mode = useTradedVol ? "vol" : flipped ? "sell" : "buy";
    return { key: key2, flipped, mode };
  }
  function setUserMultiplier(realm, leagueId, from, to, mult, useTradedVol, lifetime) {
    if (!leagueId || !Number.isFinite(mult) || mult <= 0) return;
    const { key: key2, flipped, mode } = ratioModeFor(from, to, useTradedVol);
    const hw = flipped ? { h: mult, w: 1 } : { h: 1, w: mult };
    mutateUserRatios((d) => {
      const league = d[realm][leagueId] ??= {};
      const pair = league[key2] ??= {};
      const lt = lifetime ?? pair[mode]?.lifetime ?? DEFAULT_LIFETIME;
      pair[mode] = { ...hw, lifetime: lt, expires: lifetimeExpiry(lt) };
    });
  }
  function clearUserMultiplier(realm, leagueId, from, to, useTradedVol) {
    const { key: key2, mode } = ratioModeFor(from, to, useTradedVol);
    mutateUserRatios((d) => {
      delete d[realm][leagueId]?.[key2]?.[mode];
    });
  }
  function setUserLifetime(realm, leagueId, from, to, useTradedVol, lifetime) {
    const { key: key2, mode } = ratioModeFor(from, to, useTradedVol);
    mutateUserRatios((d) => {
      const r = d[realm][leagueId]?.[key2]?.[mode];
      if (r) {
        r.lifetime = lifetime;
        r.expires = lifetimeExpiry(lifetime);
      }
    });
  }
  function getSourceRowMultiplier(maps, user, source2, from, to, useTradedVol) {
    const { key: key2, flipped, mode } = ratioModeFor(from, to, useTradedVol);
    const entry = maps?.[source2][key2];
    const custom = user?.[key2]?.[mode];
    if (isLive(custom)) {
      return {
        mult: flipped ? custom.h / custom.w : custom.w / custom.h,
        custom,
        entry
      };
    }
    return {
      mult: entry ? getPairMultiplier(entry, flipped, useTradedVol) : null,
      custom: null,
      entry
    };
  }
  function resolveUserMultiplier(user, from, to, useTradedVol) {
    if (!user) return null;
    const { key: key2, flipped, mode } = ratioModeFor(from, to, useTradedVol);
    const r = user[key2]?.[mode];
    return isLive(r) ? flipped ? r.h / r.w : r.w / r.h : null;
  }
  function makePairKey(currA, currB) {
    const a = currA.toLowerCase();
    const b = currB.toLowerCase();
    return a < b ? { key: `${a}/${b}`, flipped: false } : { key: `${b}/${a}`, flipped: true };
  }
  function selectPairEntry(leagueMaps, currA, currB, preferDirect) {
    const { key: key2, flipped } = makePairKey(currA, currB);
    const directEntry = leagueMaps.direct[key2];
    const proxyEntry = leagueMaps.proxy[key2];
    if (directEntry && proxyEntry) {
      return { entry: preferDirect ? directEntry : proxyEntry, flipped };
    }
    const chosen = directEntry ?? proxyEntry;
    return chosen ? { entry: chosen, flipped } : null;
  }
  function getPairMultiplier(entry, flipped, useTradedVol) {
    if (useTradedVol) {
      const { h, w } = entry.vol;
      if (!h || !w || h <= 0 || w <= 0) return null;
      return flipped ? h / w : w / h;
    }
    if (!flipped) {
      const { h, w } = entry.buy;
      if (!h || !w || h <= 0 || w <= 0) return null;
      return w / h;
    } else {
      const { h, w } = entry.sell;
      if (!h || !w || h <= 0 || w <= 0) return null;
      return h / w;
    }
  }
  function resolvePairMultiplier(leagueMaps, fromCurr, toCurr, preferDirect, useTradedVol, userPairs) {
    const a = fromCurr.toLowerCase();
    const b = toCurr.toLowerCase();
    if (a === b) {
      return leagueMaps.currencies.includes(a) ? 1 : null;
    }
    const userMult = resolveUserMultiplier(userPairs, a, b, useTradedVol);
    if (userMult !== null) return userMult;
    const selected = selectPairEntry(leagueMaps, a, b, preferDirect);
    if (!selected) return null;
    const mult = getPairMultiplier(
      selected.entry,
      selected.flipped,
      useTradedVol
    );
    return mult !== null && mult > 0 ? mult : null;
  }
  var LEAGUE_REALM_MAP = {
    pc: "pc",
    xbox: "xbox",
    sony: "sony",
    poe2: "poe2"
  };
  function leagueToRealm(league) {
    return LEAGUE_REALM_MAP[league?.realm?.toLowerCase()] ?? null;
  }
  function getValidLeagues(leagues, realm) {
    if (!Array.isArray(leagues) || leagues.length === 0) return [];
    const seen = /* @__PURE__ */ new Set();
    const unique = [];
    for (const league of leagues) {
      if (!league?.id || leagueToRealm(league) !== realm) continue;
      if (seen.has(league.id)) continue;
      seen.add(league.id);
      unique.push(league);
    }
    return unique;
  }
  var DEFAULT_PROXY_CANDIDATES = ["chaos", "divine", "exalted"];
  var RUTHLESS_PROXY_CANDIDATES = ["chaos", "divine", "exalted", "alch"];
  var MAX_DIRECT_AGE = 86400;
  var flipHW = (p) => ({ h: p.w, w: p.h });
  var mulHW = (a, b) => ({
    h: a.h * b.h,
    w: a.w * b.w
  });
  var quoteScore = (q) => q.vol.h + q.vol.w;
  function isStaleQuote(q, nowTs) {
    return q.timestamp !== void 0 && nowTs - q.timestamp > MAX_DIRECT_AGE;
  }
  function orientQuote(direct, have, want) {
    const flipped = have > want;
    const e = direct[flipped ? `${want}/${have}` : `${have}/${want}`];
    if (!e) return void 0;
    if (!flipped) return e;
    return {
      buy: flipHW(e.sell),
      sell: flipHW(e.buy),
      vol: flipHW(e.vol),
      timestamp: e.timestamp
    };
  }
  function hasBigDiff(a, b) {
    const smaller = Math.min(a, b);
    const larger = Math.max(a, b);
    return (larger - smaller) * 10 >= smaller * 3 && larger - smaller > 1;
  }
  function needsProxy(direct, nowTs) {
    if (!direct || quoteScore(direct) <= 0) return true;
    if (isStaleQuote(direct, nowTs)) return true;
    const useHW = direct.vol.h > direct.vol.w;
    const ratio = (r) => useHW ? r.h / r.w : r.w / r.h;
    const buyR = ratio(direct.buy);
    const sellR = ratio(direct.sell);
    const volR = ratio(direct.vol);
    if (hasBigDiff(buyR, sellR)) return true;
    return hasBigDiff((buyR + sellR) / 2, volR);
  }
  function computeProxies(direct, currencies, leagueId, nowTs) {
    const proxy2 = {};
    const candidates = leagueId.toLowerCase().includes("ruthless") ? RUTHLESS_PROXY_CANDIDATES : DEFAULT_PROXY_CANDIDATES;
    const sorted = [...currencies].sort();
    for (let i = 0; i < sorted.length; i++) {
      for (let j = i + 1; j < sorted.length; j++) {
        const have = sorted[i];
        const want = sorted[j];
        const key2 = `${have}/${want}`;
        const d = direct[key2];
        if (!needsProxy(d, nowTs)) continue;
        let best;
        for (const via of candidates) {
          if (via === have || via === want || !currencies.includes(via)) continue;
          const l1 = orientQuote(direct, have, via);
          const l2 = orientQuote(direct, via, want);
          if (!l1 || !l2) continue;
          if (quoteScore(l1) <= 0 || quoteScore(l2) <= 0) continue;
          if (isStaleQuote(l1, nowTs) || isStaleQuote(l2, nowTs)) continue;
          const score = quoteScore(l1) + quoteScore(l2);
          if (!best || score > best.score) best = { via, l1, l2, score };
        }
        if (!best) continue;
        if (d && !isStaleQuote(d, nowTs) && best.score <= quoteScore(d)) continue;
        proxy2[key2] = {
          have,
          want,
          type: "proxy",
          via: best.via,
          buy: mulHW(best.l1.buy, best.l2.buy),
          sell: mulHW(best.l1.sell, best.l2.sell),
          vol: mulHW(best.l1.vol, best.l2.vol),
          timestamp: Math.min(
            best.l1.timestamp ?? nowTs,
            best.l2.timestamp ?? nowTs
          )
        };
      }
    }
    return proxy2;
  }
  function parseR2League(raw, leagueId) {
    if (!raw || !Array.isArray(raw.c) || !Array.isArray(raw.r)) return null;
    const direct = {};
    const currencies = raw.c.map((c) => c.toLowerCase());
    for (const row of raw.r) {
      if (!Array.isArray(row) || row.length < 10) continue;
      const [hi, wi, viaIdx, ts, buyH, buyW, sellH, sellW, volH, volW] = row;
      if (viaIdx >= 0) continue;
      const haveRaw = currencies[hi];
      const wantRaw = currencies[wi];
      if (!haveRaw || !wantRaw) continue;
      const flipped = haveRaw > wantRaw;
      const have = flipped ? wantRaw : haveRaw;
      const want = flipped ? haveRaw : wantRaw;
      direct[`${have}/${want}`] = {
        have,
        want,
        type: "direct",
        buy: flipped ? { h: sellW, w: sellH } : { h: buyH, w: buyW },
        sell: flipped ? { h: buyW, w: buyH } : { h: sellH, w: sellW },
        vol: flipped ? { h: volW, w: volH } : { h: volH, w: volW },
        timestamp: ts
      };
    }
    const timestamp = typeof raw.t === "number" ? raw.t : Math.floor(Date.now() / 1e3);
    const sortedCurrencies = Array.from(new Set(currencies)).sort();
    return {
      timestamp,
      currencies: sortedCurrencies,
      direct,
      proxy: computeProxies(direct, sortedCurrencies, leagueId, timestamp)
    };
  }
  function parseR2GameFile(file) {
    if (!file || typeof file.leagues !== "object" || !file.leagues) return null;
    const out = {};
    for (const [leagueId, leagueData] of Object.entries(file.leagues)) {
      const parsed = parseR2League(leagueData, leagueId);
      if (parsed) out[leagueId] = parsed;
    }
    return out;
  }

  // lib/trade/tradeStore.ts
  var statsPoe = writable([]);
  var statsPoe2 = writable([]);
  var staticsPoe = writable([]);
  var staticsPoe2 = writable([]);
  var currentLanguage = writable(document.documentElement.lang?.split("-")[0]?.toUpperCase() || "EN");
  var leaguesAll = writable([]);

  // exchange.js
  var db2 = browser.storage.local;
  var syncing = false;
  var cache = /* @__PURE__ */ new Map();
  var pending = /* @__PURE__ */ new Map();
  Lens.marketPath = () => {
    const parts = location.pathname.split("/").filter(Boolean);
    const realm = Lens.catalog.game ? "poe2" : ["sony", "xbox"].includes(parts[2]) ? parts[2] : "pc";
    let league = "";
    if (parts[1] === "search")
      try {
        league = decodeURIComponent(
          parts[["pc", "poe2", "sony", "xbox"].includes(parts[2]) ? 3 : 2] || ""
        );
      } catch {
      }
    return { realm, league };
  };
  function includeLeagues(realm, ids) {
    const before = get2(leaguesAll);
    const current = new Set(before.filter((l) => l.realm === realm).map((l) => l.id));
    const add = ids.filter((id) => id && !current.has(id)).map((id) => ({ id, realm }));
    if (add.length) leaguesAll.set([...before, ...add]);
  }
  Lens.addLeagues = (leagues) => {
    for (const realm of ["pc", "poe2", "sony", "xbox"]) {
      includeLeagues(
        realm,
        leagues.filter(
          (l) => l.realm === realm && typeof l.id === "string" && !["__proto__", "constructor", "prototype"].includes(l.id)
        ).map((l) => l.id)
      );
    }
  };
  function receive(config, ratios) {
    syncing = true;
    try {
      if (config) {
        preferDirectExchange.set(!!config.direct);
        tadedExchangeRatios.set(config.traded ?? true);
      }
      if (ratios && JSON.stringify(ratios) !== JSON.stringify(get2(userRatios))) {
        userRatios.set(ratios);
        for (const [realm, leagues] of Object.entries(ratios))
          includeLeagues(realm, Object.keys(leagues));
      }
    } finally {
      syncing = false;
    }
  }
  Lens.ratesReady = (async () => {
    const initial = await db2.get(["settings", "potRatios"]);
    const { realm, league } = Lens.marketPath();
    includeLeagues(realm, [league]);
    receive(initial.settings || {}, initial.potRatios);
    syncing = true;
    userRatios.subscribe((data) => {
      if (!syncing)
        db2.set({ potRatios: data }).catch(() => Lens.rateStatus?.("Could not save rates", true));
      Lens.repaint?.();
    });
    for (const [key2, store] of [
      ["direct", preferDirectExchange],
      ["traded", tadedExchangeRatios]
    ]) {
      store.subscribe((value) => {
        if (!syncing) Lens.saveRateOption?.(key2, value);
      });
    }
    syncing = false;
    prune();
    setInterval(prune, 15e3);
    browser.storage.onChanged.addListener((changes, area) => {
      if (area === "local") receive(changes.settings?.newValue, changes.potRatios?.newValue);
    });
  })();
  Lens.openRealm = async (realm) => {
    const current = Lens.marketPath();
    if (current.realm === realm) includeLeagues(realm, [current.league]);
    const previous = cache.get(realm);
    if (previous?.expires > Date.now()) return previous;
    if (pending.has(realm)) return pending.get(realm);
    const task = (async () => {
      const data = await browser.runtime.sendMessage({ kind: "market", realm }).catch(() => null);
      const maps = parseR2GameFile(data?.file);
      if (maps) {
        rawPrices.update((before) => ({ ...before, [realm]: maps }));
        includeLeagues(realm, Object.keys(maps));
      }
      if (!get2(leaguesAll).some((l) => l.realm === realm)) includeLeagues(realm, ["Standard"]);
      const result = {
        expires: data?.expires || Date.now() + 3e5,
        updated: data?.file?.updated,
        error: data?.error
      };
      cache.set(realm, result);
      Lens.repaint?.();
      return result;
    })();
    pending.set(realm, task);
    try {
      return await task;
    } finally {
      pending.delete(realm);
    }
  };
  var empty = { currencies: [], direct: {}, proxy: {} };
  Lens.convertRate = (realm, league, from, to, cfg) => resolvePairMultiplier(
    get2(rawPrices)[realm]?.[league] || empty,
    from,
    to,
    cfg.direct,
    cfg.traded,
    get2(userRatios)[realm]?.[league]
  );

  // ../../node_modules/svelte/src/internal/init-operations.js
  init_operations();

  // ../../node_modules/svelte/src/version.js
  var PUBLIC_VERSION = "5";

  // ../../node_modules/svelte/src/internal/disclose-version.js
  if (typeof window !== "undefined") {
    ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(PUBLIC_VERSION);
  }

  // ../../node_modules/svelte/src/utils.js
  var DOM_BOOLEAN_ATTRIBUTES = [
    "allowfullscreen",
    "async",
    "autofocus",
    "autoplay",
    "checked",
    "controls",
    "default",
    "disabled",
    "formnovalidate",
    "indeterminate",
    "inert",
    "ismap",
    "loop",
    "multiple",
    "muted",
    "nomodule",
    "novalidate",
    "open",
    "playsinline",
    "readonly",
    "required",
    "reversed",
    "seamless",
    "selected",
    "webkitdirectory",
    "defer",
    "disablepictureinpicture",
    "disableremoteplayback"
  ];
  var DOM_PROPERTIES = [
    ...DOM_BOOLEAN_ATTRIBUTES,
    "formNoValidate",
    "isMap",
    "noModule",
    "playsInline",
    "readOnly",
    "value",
    "volume",
    "defaultValue",
    "defaultChecked",
    "srcObject",
    "noValidate",
    "allowFullscreen",
    "disablePictureInPicture",
    "disableRemotePlayback"
  ];
  var PASSIVE_EVENTS = ["touchstart", "touchmove"];
  function is_passive_event(name) {
    return PASSIVE_EVENTS.includes(name);
  }
  var STATE_CREATION_RUNES = (
    /** @type {const} */
    [
      "$state",
      "$state.raw",
      "$state.deep",
      "$derived",
      "$derived.deep",
      "$derived.by"
    ]
  );
  var RUNES = (
    /** @type {const} */
    [
      ...STATE_CREATION_RUNES,
      "$state.eager",
      "$state.snapshot",
      "$props",
      "$props.id",
      "$bindable",
      "$effect",
      "$effect.pre",
      "$effect.tracking",
      "$effect.root",
      "$effect.pending",
      "$inspect",
      "$inspect().with",
      "$inspect.trace",
      "$host"
    ]
  );

  // ../../node_modules/svelte/src/internal/client/dom/elements/events.js
  var event_symbol = /* @__PURE__ */ Symbol("events");
  var propagation_stopped_at = /* @__PURE__ */ Symbol("propagation stopped at");
  var all_registered_events = /* @__PURE__ */ new Set();
  var root_event_handles = /* @__PURE__ */ new Set();
  function replay_events(dom) {
    if (!hydrating) return;
    remove_attribute(dom, "onload");
    remove_attribute(dom, "onerror");
    const event2 = dom.__e;
    if (event2 !== void 0) {
      dom.__e = void 0;
      queueMicrotask(() => {
        if (dom.isConnected) {
          dispatch_event(dom, event2);
        }
      });
    }
  }
  function create_event(event_name, dom, handler, options = {}) {
    var is_custom_renderer = current_renderer != null;
    function target_handler(...args) {
      if (is_custom_renderer) {
        return without_reactive_context(() => {
          return handler?.apply(
            this,
            /** @type {any} */
            args
          );
        });
      }
      var event2 = (
        /** @type {Event} */
        args[0]
      );
      if (!options.capture) {
        handle_event_propagation.call(dom, event2);
      }
      if (options.capture || event2[propagation_stopped_at] !== dom) {
        return without_reactive_context(() => {
          return handler?.call(this, event2);
        });
      }
    }
    add_event_listener(dom, event_name, target_handler, options);
    return target_handler;
  }
  function event(event_name, dom, handler, capture2, passive2) {
    var options = { capture: capture2, passive: passive2 };
    var target_handler = create_event(event_name, dom, handler, options);
    if (
      // if there's a renderer we will never add to body, window or document.
      current_renderer == null && (dom === document.body || // @ts-ignore
      dom === window || // @ts-ignore
      dom === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
      dom instanceof HTMLMediaElement)
    ) {
      teardown(() => {
        remove_event_listener(dom, event_name, target_handler, options);
      });
    }
  }
  function delegated(event_name, element2, handler) {
    (element2[event_symbol] ??= {})[event_name] = handler;
  }
  function delegate(events) {
    for (var i = 0; i < events.length; i++) {
      all_registered_events.add(events[i]);
    }
    for (var fn of root_event_handles) {
      fn(events);
    }
  }
  var delegated_listeners = /* @__PURE__ */ new Map();
  function listen_to_delegated_events(target) {
    var registered_events = /* @__PURE__ */ new Set();
    var event_handle = (events) => {
      for (var i = 0; i < events.length; i++) {
        var event_name = events[i];
        if (registered_events.has(event_name)) continue;
        registered_events.add(event_name);
        var passive2 = is_passive_event(event_name);
        for (const node of [target, document]) {
          var counts = delegated_listeners.get(node);
          if (counts === void 0) {
            counts = /* @__PURE__ */ new Map();
            delegated_listeners.set(node, counts);
          }
          var count = counts.get(event_name);
          if (count === void 0) {
            node.addEventListener(event_name, handle_event_propagation, { passive: passive2 });
            counts.set(event_name, 1);
          } else {
            counts.set(event_name, count + 1);
          }
        }
      }
    };
    event_handle(array_from(all_registered_events));
    root_event_handles.add(event_handle);
    return () => {
      for (var event_name of registered_events) {
        for (const node of [target, document]) {
          var counts = (
            /** @type {Map<string, number>} */
            delegated_listeners.get(node)
          );
          var count = (
            /** @type {number} */
            counts.get(event_name)
          );
          if (--count == 0) {
            node.removeEventListener(event_name, handle_event_propagation);
            counts.delete(event_name);
            if (counts.size === 0) {
              delegated_listeners.delete(node);
            }
          } else {
            counts.set(event_name, count);
          }
        }
      }
      root_event_handles.delete(event_handle);
    };
  }
  var last_propagated_event = null;
  var last_propagated_event_clear_scheduled = false;
  function handle_event_propagation(event2) {
    var handler_element = this;
    var was_stopped = event2.cancelBubble;
    if (was_stopped && event2[propagation_stopped_at] === handler_element) return;
    if (!was_stopped) {
      delete event2[propagation_stopped_at];
    }
    var owner_document = (
      /** @type {Node} */
      handler_element.ownerDocument
    );
    var event_name = event2.type;
    var path = event2.composedPath?.() || [];
    var current_target = (
      /** @type {null | Element} */
      path[0] || event2.target
    );
    last_propagated_event = event2;
    if (!last_propagated_event_clear_scheduled) {
      last_propagated_event_clear_scheduled = true;
      setTimeout(() => {
        last_propagated_event_clear_scheduled = false;
        last_propagated_event = null;
      });
    }
    var path_idx = 0;
    var handled_at = last_propagated_event === event2 && event2[event_symbol];
    if (handled_at) {
      var at_idx = path.indexOf(handled_at);
      if (at_idx !== -1 && (handler_element === document || handler_element === /** @type {any} */
      window)) {
        event2[event_symbol] = handler_element;
        return;
      }
      var handler_idx = path.indexOf(handler_element);
      if (handler_idx === -1) {
        return;
      }
      if (at_idx <= handler_idx) {
        path_idx = at_idx;
      }
    }
    current_target = /** @type {Element} */
    path[path_idx] || event2.target;
    if (current_target === handler_element) return;
    define_property(event2, "currentTarget", {
      configurable: true,
      get() {
        return current_target || owner_document;
      }
    });
    var previous_reaction = active_reaction;
    var previous_effect = active_effect;
    set_active_reaction(null);
    set_active_effect(null);
    try {
      var throw_error;
      var other_errors = [];
      while (current_target !== null) {
        if (current_target === handler_element) break;
        try {
          var delegated2 = current_target[event_symbol]?.[event_name];
          if (delegated2 != null && (!/** @type {any} */
          current_target.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          event2.target === current_target)) {
            delegated2.call(current_target, event2);
          }
        } catch (error) {
          if (throw_error) {
            other_errors.push(error);
          } else {
            throw_error = error;
          }
        }
        if (event2.cancelBubble) {
          if (!was_stopped) {
            event2[propagation_stopped_at] = handler_element;
          }
          break;
        }
        path_idx++;
        current_target = path_idx < path.length ? (
          /** @type {Element} */
          path[path_idx]
        ) : null;
      }
      if (throw_error) {
        for (let error of other_errors) {
          queueMicrotask(() => {
            throw error;
          });
        }
        throw throw_error;
      }
    } finally {
      current_target = null;
      event2[event_symbol] = handler_element;
      delete event2.currentTarget;
      set_active_reaction(previous_reaction);
      set_active_effect(previous_effect);
    }
  }

  // ../../node_modules/svelte/src/internal/client/dom/reconciler.js
  var policy = (
    // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
    globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
      /** @param {string} html */
      createHTML: (html2) => {
        return html2;
      }
    })
  );
  function create_trusted_html(html2) {
    return (
      /** @type {string} */
      policy?.createHTML(html2) ?? html2
    );
  }
  function create_fragment_from_html(html2) {
    var elem = create_element("template");
    set_inner_html(elem, create_trusted_html(html2.replaceAll("<!>", "<!---->")));
    return elem.content;
  }

  // ../../node_modules/svelte/src/internal/client/dom/template.js
  function assign_nodes(start, end) {
    var effect2 = (
      /** @type {Effect} */
      active_effect
    );
    if (effect2.nodes === null) {
      effect2.nodes = { start, end, a: null, t: null };
    }
  }
  // @__NO_SIDE_EFFECTS__
  function from_html(content, flags2) {
    var is_fragment = (flags2 & TEMPLATE_FRAGMENT) !== 0;
    var node;
    var has_start = !content.startsWith("<!>");
    return () => {
      if (hydrating) {
        assign_nodes(hydrate_node, null);
        return hydrate_node;
      }
      if (node === void 0) {
        node = create_fragment_from_html(has_start ? content : "<!>" + content);
        if (!is_fragment) node = /** @type {TemplateNode} */
        get_first_child(node);
      }
      var clone = (
        /** @type {TemplateNode} */
        import_node2(node, true)
      );
      if (is_fragment) {
        var start = (
          /** @type {TemplateNode} */
          get_first_child(clone)
        );
        var end = (
          /** @type {TemplateNode} */
          get_last_child(clone)
        );
        assign_nodes(start, end);
      } else {
        assign_nodes(clone, clone);
      }
      return clone;
    };
  }
  // @__NO_SIDE_EFFECTS__
  function from_namespace(content, flags2, ns = "svg") {
    var has_start = !content.startsWith("<!>");
    var is_fragment = (flags2 & TEMPLATE_FRAGMENT) !== 0;
    var wrapped = `<${ns}>${has_start ? content : "<!>" + content}</${ns}>`;
    var node;
    return () => {
      if (hydrating) {
        assign_nodes(hydrate_node, null);
        return hydrate_node;
      }
      if (!node) {
        var fragment = (
          /** @type {DocumentFragment} */
          create_fragment_from_html(wrapped)
        );
        var root17 = (
          /** @type {Element} */
          get_first_child(fragment)
        );
        if (is_fragment) {
          node = create_fragment();
          while (get_first_child(root17)) {
            append_child(
              node,
              /** @type {TemplateNode} */
              get_first_child(root17)
            );
          }
        } else {
          node = /** @type {Element} */
          get_first_child(root17);
        }
      }
      var clone = (
        /** @type {TemplateNode} */
        import_node2(node, true)
      );
      if (is_fragment) {
        var start = (
          /** @type {TemplateNode} */
          get_first_child(clone)
        );
        var end = (
          /** @type {TemplateNode} */
          get_last_child(clone)
        );
        assign_nodes(start, end);
      } else {
        assign_nodes(clone, clone);
      }
      return clone;
    };
  }
  // @__NO_SIDE_EFFECTS__
  function from_svg(content, flags2) {
    return /* @__PURE__ */ from_namespace(content, flags2, "svg");
  }
  function text(value = "") {
    if (!hydrating) {
      var t = create_text(value + "");
      assign_nodes(t, t);
      return t;
    }
    var node = hydrate_node;
    if (node_type(node) !== TEXT_NODE) {
      insert_before(node, node = create_hydration_text());
      set_hydrate_node(node);
    } else {
      merge_text_nodes(
        /** @type {Text} */
        node
      );
    }
    assign_nodes(node, node);
    return node;
  }
  function comment() {
    if (hydrating) {
      assign_nodes(hydrate_node, null);
      return hydrate_node;
    }
    var frag = create_fragment();
    var start = create_comment("");
    var anchor = create_anchor();
    append_child(frag, start);
    append_child(frag, anchor);
    assign_nodes(start, anchor);
    return frag;
  }
  function append(anchor, dom) {
    if (hydrating) {
      var effect2 = (
        /** @type {Effect & { nodes: EffectNodes }} */
        active_effect
      );
      if ((effect2.f & REACTION_RAN) === 0 || effect2.nodes.end === null) {
        effect2.nodes.end = hydrate_node;
      }
      hydrate_next();
      return;
    }
    if (anchor === null) {
      return;
    }
    insert_before(
      anchor,
      /** @type {Node} */
      dom
    );
  }

  // ../../node_modules/svelte/src/internal/client/dom/blocks/boundary.js
  var flags = EFFECT_TRANSPARENT | EFFECT_PRESERVED;
  var boundaries_used = false;
  var Boundary = class {
    /** @type {Boundary | null} */
    parent;
    is_pending = false;
    /**
     * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
     * Inherited from parent boundary, or defaults to identity.
     * @type {(error: unknown) => unknown}
     */
    transform_error;
    /** @type {TemplateNode} */
    #anchor;
    /** @type {TemplateNode | null} */
    #hydrate_open = hydrating ? hydrate_node : null;
    /** @type {BoundaryProps} */
    #props;
    /** @type {((anchor: Node) => void)} */
    #children;
    /** @type {Effect} */
    #effect;
    /** @type {Effect | null} */
    #main_effect = null;
    /** @type {Effect | null} */
    #pending_effect = null;
    /** @type {Effect | null} */
    #failed_effect = null;
    /** @type {DocumentFragment | null} */
    #offscreen_fragment = null;
    /**
     * The number of pending async deriveds/expressions. Public so that `pending()` can
     * create the `effect_pending` source with the current count
     */
    local_pending_count = 0;
    #pending_count_update_queued = false;
    /**
     * User effects created inside this boundary. They will run when the boundary is revealed
     * @type {Effect[]}
     */
    #effects = [];
    /**
     * A source containing the number of pending async deriveds/expressions.
     * Only created if `$effect.pending()` is used inside the boundary,
     * otherwise updating the source results in needless `Batch.ensure()`
     * calls followed by no-op flushes. Created and cleared by `pending()` (outside the class, so
     * that `createSubscriber` is tree-shaken when `$effect.pending()` is unused)
     * @type {Source<number> | null}
     */
    effect_pending = null;
    /**
     * Subscribes the current reaction to `effect_pending`. Created by `pending()` on first use
     * @type {(() => void) | null}
     */
    effect_pending_subscriber = null;
    /**
     * @param {TemplateNode} node
     * @param {BoundaryProps} props
     * @param {((anchor: Node) => void)} children
     * @param {((error: unknown) => unknown) | undefined} [transform_error]
     */
    constructor(node, props, children, transform_error) {
      this.#anchor = node;
      this.#props = props;
      this.#children = (anchor) => {
        var effect2 = (
          /** @type {Effect} */
          active_effect
        );
        effect2.b = this;
        effect2.f |= BOUNDARY_EFFECT;
        children(anchor);
      };
      this.parent = /** @type {Effect} */
      active_effect.b;
      this.transform_error = transform_error ?? this.parent?.transform_error ?? ((e) => e);
      this.#effect = block(() => {
        if (hydrating) {
          const comment_data = read_hydration_instruction(
            /** @type {TemplateNode} */
            this.#hydrate_open
          );
          hydrate_next();
          const server_rendered_pending = async_mode_flag && comment_data === HYDRATION_START_ELSE;
          const server_rendered_failed = comment_data.startsWith(HYDRATION_START_FAILED);
          if (server_rendered_failed) {
            const serialized_error = JSON.parse(comment_data.slice(HYDRATION_START_FAILED.length));
            this.#hydrate_failed_content(serialized_error);
          } else if (server_rendered_pending) {
            this.#hydrate_pending_content();
          } else {
            this.#hydrate_resolved_content();
          }
        } else {
          this.#render();
        }
        if (async_mode_flag && "pending" in props) {
          return () => {
            pending_boundaries.delete(this);
          };
        }
      }, flags);
      if (hydrating) {
        this.#anchor = hydrate_node;
      }
    }
    #hydrate_resolved_content() {
      var was_hydrating = hydrating;
      try {
        this.#main_effect = branch(() => this.#children(this.#anchor));
      } catch (error) {
        if (was_hydrating) set_hydrating(true);
        this.error(error);
      }
    }
    /**
     * @param {unknown} error The deserialized error from the server's hydration comment
     */
    #hydrate_failed_content(error) {
      const failed = untrack(() => this.#props.failed);
      const { reset: reset2, invoke_onerror } = this.#create_reset(error);
      queue_micro_task(invoke_onerror);
      if (!failed) return;
      this.#failed_effect = branch(() => {
        failed(
          this.#anchor,
          () => error,
          () => reset2
        );
      });
    }
    /**
     * Creates the `reset` function for a failed boundary, along with a function
     * that invokes `onerror` with it (if provided)
     * @param {unknown} error
     * @returns {{ reset: () => void, invoke_onerror: () => void }}
     */
    #create_reset(error) {
      var did_reset = false;
      var calling_on_error = false;
      const reset2 = () => {
        if (this.#is_destroyed()) return;
        if (did_reset) {
          svelte_boundary_reset_noop();
          return;
        }
        did_reset = true;
        if (calling_on_error) {
          svelte_boundary_reset_onerror();
        }
        if (this.#failed_effect !== null) {
          pause_effect(this.#failed_effect, () => {
            this.#failed_effect = null;
          });
        }
        this.#run(() => {
          this.#render();
        });
      };
      const invoke_onerror = () => {
        if (this.#is_destroyed()) return;
        try {
          calling_on_error = true;
          this.#props.onerror?.(error, reset2);
          calling_on_error = false;
        } catch (err) {
          invoke_error_boundary(err, this.#effect && this.#effect.parent);
        }
      };
      return { reset: reset2, invoke_onerror };
    }
    #is_destroyed() {
      return (this.#effect.f & (DESTROYED | DESTROYING)) !== 0;
    }
    #hydrate_pending_content() {
      const pending3 = untrack(() => this.#props.pending);
      if (!async_mode_flag || !pending3) return;
      this.is_pending = true;
      this.#pending_effect = branch(() => pending3(this.#anchor));
      queue_micro_task(() => {
        if (this.#is_destroyed()) return;
        var previous_renderer = custom_renderers_flag ? push_renderer(this.#effect.r) : null;
        var fragment = this.#offscreen_fragment = create_fragment();
        var anchor = create_anchor();
        append_child(fragment, anchor);
        try {
          this.#main_effect = this.#run(() => branch(() => this.#children(anchor)));
          var batch = Batch.ensure();
          if (!async_mode_flag || this.is_ready(batch)) {
            this.reveal();
          } else {
            pending_boundaries.add(this);
          }
        } catch (error) {
          try {
            this.error(error);
          } catch (error2) {
            invoke_error_boundary(error2, this.#effect.parent);
          }
        } finally {
          if (custom_renderers_flag) pop_renderer(previous_renderer);
        }
      });
    }
    #render() {
      try {
        this.local_pending_count = 0;
        this.#main_effect = branch(() => {
          this.#children(this.#anchor);
        });
        const pending3 = async_mode_flag ? untrack(() => this.#props.pending) : void 0;
        var batch = Batch.ensure();
        if (pending3 && !this.is_ready(batch)) {
          this.is_pending = true;
          var fragment = this.#offscreen_fragment = create_fragment();
          move_effect(this.#main_effect, fragment);
          this.#pending_effect = branch(() => pending3(this.#anchor));
          pending_boundaries.add(this);
        }
      } catch (error) {
        this.error(error);
      }
    }
    /**
     * Defer an effect inside a pending boundary until the boundary resolves
     * @param {Effect} effect
     */
    defer_effect(effect2) {
      this.#effects.push(effect2);
    }
    /**
     * @template T
     * @param {() => T} fn
     */
    #run(fn) {
      var previous_effect = active_effect;
      var previous_reaction = active_reaction;
      var previous_ctx = component_context;
      set_active_effect(this.#effect);
      set_active_reaction(this.#effect);
      set_component_context(this.#effect.ctx);
      var previous_renderer = custom_renderers_flag ? push_renderer(this.#effect.r) : null;
      try {
        return Batch.ensure().with_view(fn);
      } finally {
        set_active_effect(previous_effect);
        set_active_reaction(previous_reaction);
        set_component_context(previous_ctx);
        if (custom_renderers_flag) pop_renderer(previous_renderer);
      }
    }
    /**
     * @param {Batch} batch
     */
    is_ready(batch) {
      return batch.is_boundary_ready(
        /** @type {Effect} */
        this.#main_effect
      );
    }
    reveal() {
      this.is_pending = false;
      if (async_mode_flag) pending_boundaries.delete(this);
      if (this.#pending_effect) {
        pause_effect(this.#pending_effect, () => {
          this.#pending_effect = null;
        });
      }
      if (this.#offscreen_fragment) {
        var previous_renderer = custom_renderers_flag ? push_renderer(this.#effect.r) : null;
        try {
          insert_before(this.#anchor, this.#offscreen_fragment);
          this.#offscreen_fragment = null;
        } finally {
          if (custom_renderers_flag) pop_renderer(previous_renderer);
        }
      }
    }
    /**
     * @param {Effect[]} queue
     */
    queue_effects(queue) {
      for (const effect2 of this.#effects) {
        set_signal_status(effect2, DIRTY);
        queue.push(effect2);
      }
      this.#effects.length = 0;
    }
    /**
     * Update the source that powers `$effect.pending()` inside this boundary.
     * Do not call from inside the class
     * @param {1 | -1} d
     */
    update_effect_pending(d) {
      if (!async_mode_flag) return;
      this.local_pending_count += d;
      if (!this.effect_pending || this.#pending_count_update_queued) return;
      this.#pending_count_update_queued = true;
      queue_micro_task(() => {
        this.#pending_count_update_queued = false;
        if (this.effect_pending) {
          internal_set(this.effect_pending, this.local_pending_count);
        }
      });
    }
    /** @param {unknown} error */
    error(error) {
      if (error === HYDRATION_ERROR) {
        throw error;
      }
      if (!boundaries_used || !untrack(() => this.#props.onerror || this.#props.failed)) {
        throw error;
      }
      if (async_mode_flag && current_batch?.is_fork) {
        if (this.#main_effect) current_batch.skip_effect(this.#main_effect);
        if (this.#pending_effect) current_batch.skip_effect(this.#pending_effect);
        if (this.#failed_effect) current_batch.skip_effect(this.#failed_effect);
        current_batch.oncommit(() => {
          if (!this.#is_destroyed()) this.#handle_error(error);
        });
      } else {
        this.#handle_error(error);
      }
    }
    /**
     * @param {unknown} error
     */
    #handle_error(error) {
      if (!boundaries_used) return;
      if (async_mode_flag && this.is_pending) {
        this.is_pending = false;
        pending_boundaries.delete(this);
      }
      if (this.#main_effect) {
        destroy_effect(this.#main_effect);
        this.#main_effect = null;
      }
      if (this.#pending_effect) {
        destroy_effect(this.#pending_effect);
        this.#pending_effect = null;
      }
      if (this.#failed_effect) {
        destroy_effect(this.#failed_effect);
        this.#failed_effect = null;
      }
      if (hydrating) {
        set_hydrate_node(
          /** @type {TemplateNode} */
          this.#hydrate_open
        );
        next();
        set_hydrate_node(skip_nodes());
      }
      const failed = untrack(() => this.#props.failed);
      const handle_error_result = (transformed_error) => {
        if (this.#is_destroyed()) return;
        const { reset: reset2, invoke_onerror } = this.#create_reset(transformed_error);
        invoke_onerror();
        if (failed && !this.#is_destroyed()) {
          this.#failed_effect = this.#run(() => {
            try {
              return branch(() => {
                var effect2 = (
                  /** @type {Effect} */
                  active_effect
                );
                effect2.b = this;
                effect2.f |= BOUNDARY_EFFECT;
                failed(
                  this.#anchor,
                  () => transformed_error,
                  () => reset2
                );
              });
            } catch (error2) {
              invoke_error_boundary(
                error2,
                /** @type {Effect} */
                this.#effect.parent
              );
              return null;
            }
          });
        }
      };
      queue_micro_task(() => {
        if (this.#is_destroyed()) return;
        var result;
        try {
          result = this.transform_error(error);
        } catch (e) {
          invoke_error_boundary(e, this.#effect && this.#effect.parent);
          return;
        }
        if (result !== null && typeof result === "object" && typeof /** @type {any} */
        result.then === "function") {
          result.then(
            handle_error_result,
            /** @param {unknown} e */
            (e) => invoke_error_boundary(e, this.#effect && this.#effect.parent)
          );
        } else {
          handle_error_result(result);
        }
      });
    }
  };

  // ../../node_modules/svelte/src/internal/client/render.js
  var should_intro = true;
  function set_text(text2, value) {
    var str = value == null ? "" : typeof value === "object" ? `${value}` : value;
    if (str !== /** @type {any} */
    (text2[TEXT_CACHE] ??= get_node_value(text2))) {
      text2[TEXT_CACHE] = str;
      set_node_value(text2, `${str}`);
    }
  }
  function mount(component2, options) {
    return _mount(component2, options);
  }
  function hydrate(component2, options) {
    options.intro = options.intro ?? false;
    const target = options.target;
    const was_hydrating = hydrating;
    const previous_hydrate_node = hydrate_node;
    try {
      var anchor = get_first_child(target);
      while (anchor && (node_type(anchor) !== COMMENT_NODE || get_node_value(anchor) !== HYDRATION_START)) {
        anchor = get_next_sibling(anchor);
      }
      if (!anchor) {
        throw HYDRATION_ERROR;
      }
      set_hydrating(true);
      set_hydrate_node(
        /** @type {Comment} */
        anchor
      );
      const instance = _mount(component2, { ...options, anchor });
      if (async_mode_flag && current_batch !== null) {
        current_batch.commit_writes();
      }
      set_hydrating(false);
      return (
        /**  @type {Exports} */
        instance
      );
    } catch (error) {
      if (error instanceof Error && error.message.split("\n").some((line) => line.startsWith("https://svelte.dev/e/"))) {
        throw error;
      }
      if (error !== HYDRATION_ERROR) {
        console.warn("Failed to hydrate: ", error);
      }
      if (options.recover === false) {
        hydration_failed();
      }
      clear_text_content(target);
      set_hydrating(false);
      return mount(component2, options);
    } finally {
      set_hydrating(was_hydrating);
      set_hydrate_node(previous_hydrate_node);
    }
  }
  function _mount(Component, options) {
    var previous_renderer = custom_renderers_flag && options.renderer ? push_renderer(options.renderer) : void 0;
    var was_hydrating_data = hydrating_data;
    set_hydrating_data(false);
    try {
      return _mount_inner(Component, options);
    } finally {
      set_hydrating_data(was_hydrating_data);
      if (custom_renderers_flag && previous_renderer !== void 0) pop_renderer(previous_renderer);
    }
  }
  function _mount_inner(Component, { target, anchor, props = {}, events, context, intro = true, transformError, renderer }) {
    var component2 = void 0;
    var unmount2 = component_root(() => {
      var anchor_node = anchor ?? /** @type {Text} */
      append_child(
        /** @type {Node} */
        target,
        create_anchor()
      );
      new Boundary(
        /** @type {TemplateNode} */
        anchor_node,
        {
          pending: () => {
          }
        },
        (anchor_node2) => {
          push({});
          var ctx = (
            /** @type {ComponentContext} */
            component_context
          );
          if (context) ctx.c = context;
          if (events) {
            props.$$events = events;
          }
          if (hydrating) {
            assign_nodes(
              /** @type {TemplateNode} */
              anchor_node2,
              null
            );
          }
          should_intro = intro;
          component2 = Component(anchor_node2, props) || mark_as_component();
          should_intro = true;
          if (hydrating) {
            active_effect.nodes.end = hydrate_node;
            if (hydrate_node === null || node_type(hydrate_node) !== COMMENT_NODE || get_node_value(hydrate_node) !== HYDRATION_END) {
              hydration_mismatch();
              throw HYDRATION_ERROR;
            }
          }
          pop();
        },
        transformError
      );
      var stop_listening = renderer ? null : listen_to_delegated_events(
        /** @type {EventTarget} */
        target
      );
      return () => {
        stop_listening?.();
        if (anchor_node !== anchor) {
          var parent = get_parent_node(
            /** @type {Node} */
            anchor_node
          );
          if (parent) remove_child(
            parent,
            /** @type {ChildNode} */
            anchor_node
          );
        }
      };
    });
    mounted_components.set(component2, unmount2);
    return component2;
  }
  var mounted_components = /* @__PURE__ */ new WeakMap();
  function unmount(component2, options) {
    const fn = mounted_components.get(component2);
    if (fn) {
      mounted_components.delete(component2);
      return fn(options);
    }
    if (dev_fallback_default) {
      lifecycle_double_unmount();
    }
    return Promise.resolve();
  }

  // ../../node_modules/svelte/src/internal/client/dom/blocks/branches.js
  var BranchManager = class {
    /** @type {TemplateNode} */
    anchor;
    /** @type {Map<Batch, Key>} */
    #batches = /* @__PURE__ */ new Map();
    /**
     * Map of keys to effects that are currently rendered in the DOM.
     * These effects are visible and actively part of the document tree.
     * Example:
     * ```
     * {#if condition}
     * 	foo
     * {:else}
     * 	bar
     * {/if}
     * ```
     * Can result in the entries `true->Effect` and `false->Effect`
     * @type {Map<Key, Effect>}
     */
    #onscreen = /* @__PURE__ */ new Map();
    /**
     * Similar to #onscreen with respect to the keys, but contains branches that are not yet
     * in the DOM, because their insertion is deferred.
     * @type {Map<Key, Branch>}
     */
    #offscreen = /* @__PURE__ */ new Map();
    /**
     * Keys of effects that are currently outroing
     * @type {Set<Key>}
     */
    #outroing = /* @__PURE__ */ new Set();
    /**
     * Whether to pause (i.e. outro) on change, or destroy immediately.
     * This is necessary for `<svelte:element>`
     */
    #transition = true;
    /**
     * The renderer that was active when this BranchManager was created.
     * Needed so that #commit can push the correct renderer when doing DOM operations
     * outside of an effect context (e.g. as a batch commit callback).
     * @type {Renderer | null}
     */
    #renderer = null;
    /** @type {((batch: Batch) => void) | null} */
    #oncommit = null;
    /**
     * @param {TemplateNode} anchor
     * @param {boolean} transition
     */
    constructor(anchor, transition2 = true) {
      this.anchor = anchor;
      this.#transition = transition2;
      this.#renderer = current_renderer;
    }
    /**
     * @param {Effect | null} block The controlling block for deferred commits
     * @param {Batch} batch
     */
    #commit(block2, batch) {
      if (!this.#batches.has(batch)) return;
      if (block2 && batch.is_skipped(block2)) {
        set_signal_status(block2, DIRTY);
        this.#discard(batch);
        return;
      }
      var previous_renderer = custom_renderers_flag ? push_renderer(this.#renderer) : null;
      try {
        var key2 = (
          /** @type {Key} */
          this.#batches.get(batch)
        );
        var onscreen = this.#onscreen.get(key2);
        if (onscreen) {
          resume_effect(onscreen);
          this.#outroing.delete(key2);
        } else {
          var offscreen = this.#offscreen.get(key2);
          if (offscreen) {
            this.#onscreen.set(key2, offscreen.effect);
            this.#offscreen.delete(key2);
            if (dev_fallback_default) {
              get_last_child(offscreen.fragment)[HMR_ANCHOR] = this.anchor;
            }
            remove_node(
              /** @type {ChildNode} */
              get_last_child(offscreen.fragment)
            );
            insert_before(this.anchor, offscreen.fragment);
            onscreen = offscreen.effect;
            onscreen.f &= ~EFFECT_OFFSCREEN;
            resume_effect(onscreen);
          }
        }
        this.#discard(batch);
        for (const [k, effect2] of this.#onscreen) {
          if (k === key2 || this.#outroing.has(k)) continue;
          const on_destroy = () => {
            const keys = Array.from(this.#batches.values());
            if (keys.includes(k)) {
              var fragment = create_fragment();
              move_effect(effect2, fragment);
              effect2.f |= EFFECT_OFFSCREEN;
              resume_effect(effect2);
              append_child(fragment, create_anchor());
              this.#offscreen.set(k, { effect: effect2, fragment });
            } else {
              destroy_effect(effect2);
            }
            this.#outroing.delete(k);
            this.#onscreen.delete(k);
          };
          if (this.#transition || !onscreen) {
            this.#outroing.add(k);
            pause_effect(effect2, on_destroy, false);
          } else {
            on_destroy();
          }
        }
      } finally {
        if (custom_renderers_flag) pop_renderer(previous_renderer);
      }
    }
    /**
     * @param {Batch} batch
     */
    #discard = (batch) => {
      for (const b of this.#batches.keys()) {
        if (b === batch || !b.linked) this.#batches.delete(b);
      }
      const keys = Array.from(this.#batches.values());
      for (const [k, branch2] of this.#offscreen) {
        if (!keys.includes(k)) {
          destroy_effect(branch2.effect);
          this.#offscreen.delete(k);
        }
      }
    };
    /**
     *
     * @param {any} key
     * @param {null | ((target: TemplateNode) => void)} fn
     */
    ensure(key2, fn) {
      var batch = (
        /** @type {Batch} */
        current_batch
      );
      var defer = should_defer_append();
      if (fn && !this.#onscreen.has(key2) && !this.#offscreen.has(key2)) {
        if (defer) {
          var fragment = create_fragment();
          var target = create_anchor();
          append_child(fragment, target);
          var effect2 = branch(() => fn(target));
          effect2.f |= EFFECT_OFFSCREEN;
          batch.unskip_new_effect(effect2);
          this.#offscreen.set(key2, { effect: effect2, fragment });
        } else {
          this.#onscreen.set(
            key2,
            branch(() => fn(this.anchor))
          );
        }
      }
      this.#batches.set(batch, key2);
      if (hydrating) {
        this.anchor = hydrate_node;
      }
      if (defer || async_mode_flag && batch?.started) {
        for (const [k, effect3] of this.#onscreen) {
          if (k === key2) {
            batch.unskip_effect(effect3);
          } else {
            batch.skip_effect(effect3);
          }
        }
        for (const [k, branch2] of this.#offscreen) {
          if (k === key2) {
            batch.unskip_effect(branch2.effect);
          } else {
            batch.skip_effect(branch2.effect);
          }
        }
        this.#oncommit ??= this.#commit.bind(this, active_effect);
        batch.oncommit(this.#oncommit);
        batch.ondiscard(this.#discard);
      } else {
        this.#commit(null, batch);
        if (!async_mode_flag && batch !== null && batch.has_skipped_branches) {
          var selected = this.#onscreen.get(key2);
          if (selected !== void 0) {
            batch.unskip_effect(selected);
          }
        }
      }
    }
  };

  // ../../node_modules/svelte/src/index-client.js
  if (dev_fallback_default) {
    let throw_rune_error = function(rune) {
      if (!(rune in globalThis)) {
        let value;
        Object.defineProperty(globalThis, rune, {
          configurable: true,
          // eslint-disable-next-line getter-return
          get: () => {
            if (value !== void 0) {
              return value;
            }
            rune_outside_svelte({ rune });
          },
          set: (v) => {
            value = v;
          }
        });
      }
    };
    throw_rune_error("$state");
    throw_rune_error("$effect");
    throw_rune_error("$derived");
    throw_rune_error("$inspect");
    throw_rune_error("$props");
    throw_rune_error("$bindable");
  }
  function onMount(fn) {
    if (component_context === null) {
      lifecycle_outside_component({ name: "onMount" });
    }
    if (legacy_mode_flag && component_context.l !== null) {
      init_update_callbacks(component_context).m.push(fn);
    } else {
      user_effect(() => {
        const cleanup = untrack(fn);
        if (typeof cleanup === "function") return (
          /** @type {() => void} */
          cleanup
        );
      });
    }
  }
  function onDestroy(fn) {
    if (component_context === null) {
      lifecycle_outside_component({ name: "onDestroy" });
    }
    onMount(() => () => untrack(fn));
  }
  function create_custom_event(type, detail, { bubbles = false, cancelable = false } = {}) {
    return new CustomEvent(type, { detail, bubbles, cancelable });
  }
  function createEventDispatcher() {
    const active_component_context = component_context;
    if (active_component_context === null) {
      lifecycle_outside_component({ name: "createEventDispatcher" });
    }
    return (type, detail, options) => {
      const events = (
        /** @type {Record<string, Function | Function[]>} */
        active_component_context.s.$$events?.[
          /** @type {string} */
          type
        ]
      );
      if (events) {
        const callbacks = is_array(events) ? events.slice() : [events];
        const event2 = create_custom_event(
          /** @type {string} */
          type,
          detail,
          options
        );
        for (const fn of callbacks) {
          fn.call(active_component_context.x, event2);
        }
        return !event2.defaultPrevented;
      }
      return true;
    };
  }
  function init_update_callbacks(context) {
    var l = (
      /** @type {ComponentContextLegacy} */
      context.l
    );
    return l.u ??= { a: [], b: [], m: [] };
  }

  // ../../node_modules/svelte/src/internal/client/dev/css.js
  var all_styles = /* @__PURE__ */ new Map();
  function register_style(hash2, style) {
    var styles = all_styles.get(hash2);
    if (!styles) {
      styles = /* @__PURE__ */ new Set();
      all_styles.set(hash2, styles);
    }
    styles.add(style);
  }

  // ../../node_modules/svelte/src/internal/client/dom/blocks/if.js
  function if_block(node, fn, elseif = false) {
    var marker;
    if (hydrating) {
      marker = hydrate_node;
      hydrate_next();
    }
    var branches = new BranchManager(node);
    var flags2 = elseif ? EFFECT_TRANSPARENT : 0;
    function update_branch(key2, fn2) {
      if (hydrating) {
        var data = read_hydration_instruction(
          /** @type {TemplateNode} */
          marker
        );
        if (key2 !== parseInt(data.substring(1))) {
          var anchor = skip_nodes();
          set_hydrate_node(anchor);
          branches.anchor = anchor;
          set_hydrating(false);
          branches.ensure(key2, fn2);
          set_hydrating(true);
          return;
        }
      }
      branches.ensure(key2, fn2);
    }
    block(() => {
      var has_branch = false;
      fn((fn2, key2 = 0) => {
        has_branch = true;
        update_branch(key2, fn2);
      });
      if (!has_branch) {
        update_branch(-1, null);
      }
    }, flags2);
  }

  // ../../node_modules/svelte/src/internal/shared/attributes.js
  function clsx(value) {
    return typeof value === "object" ? merge_classes(value) : value ?? "";
  }
  var whitespace = /[ \t\n\r\f\v\u00a0\ufeff]+/;
  function merge_classes(value) {
    var parts = [];
    var classes = /* @__PURE__ */ new Map();
    function append2(part) {
      var index2 = parts.length;
      parts.push(part);
      if (!whitespace.test(part)) {
        var occurrences = classes.get(part);
        if (occurrences) occurrences.push(index2);
        else classes.set(part, [index2]);
      }
    }
    function pop2() {
      parts.pop();
      while (parts[parts.length - 1] === "") parts.pop();
    }
    function visit(value2) {
      if (!value2) return;
      if (typeof value2 === "string" || typeof value2 === "number") {
        if (parts.length) append2(" ");
        for (var part of ("" + value2).match(
          /[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g
        ) || []) {
          append2(part);
        }
      } else if (is_array(value2)) {
        for (var i = 0; i < value2.length; i++) {
          visit(value2[i]);
        }
      } else if (typeof value2 === "object") {
        for (var key2 in value2) {
          var enabled = value2[key2];
          if (enabled && key2) {
            visit(key2);
          } else if (enabled === false) {
            for (var name of key2.split(whitespace)) {
              var occurrences = classes.get(name);
              if (!occurrences) continue;
              classes.delete(name);
              for (var index2 of occurrences) {
                if (index2 < parts.length - 2) {
                  parts[index2] = parts[index2 + 1] = "";
                } else {
                  pop2();
                  pop2();
                }
              }
            }
          }
        }
      }
    }
    visit(value);
    return parts.join("");
  }
  function remove_class(classname, key2) {
    var a = 0;
    while ((a = classname.indexOf(key2, a)) >= 0) {
      var b = a + key2.length;
      if ((a === 0 || whitespace.test(classname[a - 1])) && (b === classname.length || whitespace.test(classname[b]))) {
        if (b === classname.length) return classname.substring(0, a - 1);
        classname = classname.substring(0, a) + classname.substring(b + 1);
      } else {
        a = b;
      }
    }
    return classname;
  }
  function to_class(value, hash2, directives) {
    var classname = value == null ? "" : "" + value;
    if (hash2) {
      classname = classname ? classname + " " + hash2 : hash2;
    }
    if (directives) {
      for (var key2 of Object.keys(directives)) {
        if (directives[key2]) {
          classname = classname ? classname + " " + key2 : key2;
        } else if (classname.length) {
          classname = remove_class(classname, key2);
        }
      }
    }
    return classname === "" ? null : classname;
  }
  function append_styles(styles, important = false) {
    var separator = important ? " !important;" : ";";
    var css = "";
    for (var key2 of Object.keys(styles)) {
      var value = styles[key2];
      if (value != null && value !== "") {
        css += " " + key2 + ": " + value + separator;
      }
    }
    return css;
  }
  function to_css_name(name) {
    if (name[0] !== "-" || name[1] !== "-") {
      return name.toLowerCase();
    }
    return name;
  }
  function to_style(value, styles) {
    if (styles) {
      var new_style = "";
      var normal_styles;
      var important_styles;
      if (Array.isArray(styles)) {
        normal_styles = styles[0];
        important_styles = styles[1];
      } else {
        normal_styles = styles;
      }
      if (value) {
        value = String(value).trim();
        var in_str = false;
        var in_apo = 0;
        var reserved_names = [];
        if (normal_styles) {
          reserved_names.push(...Object.keys(normal_styles).map(to_css_name));
        }
        if (important_styles) {
          reserved_names.push(...Object.keys(important_styles).map(to_css_name));
        }
        var start_index = 0;
        var property = "";
        var name = null;
        const len = value.length;
        for (var i = 0; i <= len; i++) {
          var c = value[i];
          if (in_str) {
            if (in_str === c) {
              in_str = false;
            }
          } else if (c === "/" && value[i + 1] === "*") {
            var end = value.indexOf("*/", i + 2);
            if (end === -1) break;
            property += value.slice(start_index, i);
            i = end + 1;
            start_index = i + 1;
          } else if (c === '"' || c === "'") {
            in_str = c;
          } else if (c === "(") {
            in_apo++;
          } else if (c === ")") {
            in_apo--;
          } else if (in_apo === 0) {
            if (c === ":" && name === null) {
              name = to_css_name((property + value.slice(start_index, i)).trim());
            } else if (c === ";" || i === len) {
              if (name !== null && !reserved_names.includes(name)) {
                property += value.slice(start_index, i);
                new_style += " " + property.trim() + ";";
              }
              start_index = i + 1;
              property = "";
              name = null;
            }
          }
        }
      }
      if (normal_styles) {
        new_style += append_styles(normal_styles);
      }
      if (important_styles) {
        new_style += append_styles(important_styles, true);
      }
      new_style = new_style.trim();
      return new_style === "" ? null : new_style;
    }
    return value == null ? null : String(value);
  }

  // ../../node_modules/svelte/src/internal/client/dom/blocks/each.js
  function index(_, i) {
    return i;
  }
  function pause_effects(state2, to_destroy, controlled_anchor) {
    var done = [];
    var length = to_destroy.length;
    var group;
    for (var i = 0; i < length; i++) {
      let effect2 = to_destroy[i];
      pause_effect(
        effect2,
        () => {
          if (group) {
            group.pending.delete(effect2);
            group.done.add(effect2);
            if (group.pending.size === 0) {
              var groups = (
                /** @type {Set<EachOutroGroup>} */
                state2.outrogroups
              );
              destroy_effects(state2, array_from(group.done));
              groups.delete(group);
              if (groups.size === 0) {
                state2.outrogroups = null;
              }
            }
          } else {
            done.push(effect2);
          }
        },
        false
      );
    }
    if (done.length === length) {
      var fast_path = controlled_anchor !== null && state2.pending.size === 0;
      if (fast_path) {
        var anchor = (
          /** @type {Element} */
          controlled_anchor
        );
        var parent_node = (
          /** @type {Element} */
          get_parent_node(anchor)
        );
        clear_text_content(parent_node);
        append_child(parent_node, anchor);
        state2.items.clear();
      }
      destroy_effects(state2, to_destroy, !fast_path);
    } else {
      group = {
        pending: new Set(to_destroy),
        done: new Set(done)
      };
      for (const effect2 of done) {
        group.pending.delete(effect2);
      }
      (state2.outrogroups ??= /* @__PURE__ */ new Set()).add(group);
    }
  }
  function selected_effects(state2) {
    var selected = /* @__PURE__ */ new Set();
    for (const keys of state2.pending.values()) {
      for (const key2 of keys) {
        selected.add(
          /** @type {EachItem} */
          state2.items.get(key2).e
        );
      }
    }
    return selected;
  }
  function destroy_effects(state2, to_destroy, remove_dom = true) {
    var preserved_effects = state2.pending.size > 0 ? selected_effects(state2) : void 0;
    for (var i = 0; i < to_destroy.length; i++) {
      var e = to_destroy[i];
      if (preserved_effects?.has(e)) {
        e.f |= EFFECT_OFFSCREEN;
        const fragment = create_fragment();
        move_effect(e, fragment);
        resume_effect(e);
        if (e !== state2.effect.last) {
          link(state2, e.prev, e.next);
          link(state2, state2.effect.last, e);
          link(state2, e, null);
        }
      } else {
        destroy_effect(to_destroy[i], remove_dom);
      }
    }
  }
  function is_outroing(state2, effect2) {
    if (state2.outrogroups !== null) {
      for (const group of state2.outrogroups) {
        if (group.pending.has(effect2) || group.done.has(effect2)) return true;
      }
    }
    return false;
  }
  var offscreen_anchors = /* @__PURE__ */ new WeakMap();
  var dom_weak_key = {};
  function get_offscreen_anchor() {
    var cached = offscreen_anchors.get(current_renderer ?? dom_weak_key);
    if (cached) return cached;
    var offscreen_anchor = create_anchor();
    if (current_renderer) {
      var fragment = create_fragment();
      append_child(fragment, offscreen_anchor);
    }
    offscreen_anchors.set(current_renderer ?? dom_weak_key, offscreen_anchor);
    return offscreen_anchor;
  }
  function each(node, flags2, get_collection, get_key, render_fn, fallback_fn = null) {
    var anchor = node;
    var items = /* @__PURE__ */ new Map();
    var is_controlled = (flags2 & EACH_IS_CONTROLLED) !== 0;
    var renderer = current_renderer;
    if (is_controlled) {
      var parent_node = (
        /** @type {Element} */
        node
      );
      anchor = hydrating ? set_hydrate_node(get_first_child(parent_node)) : (
        /** @type {Text} */
        append_child(parent_node, create_anchor())
      );
    }
    if (hydrating) {
      hydrate_next();
    }
    var fallback2 = null;
    var each_array = derived_safe_equal(() => {
      var collection = get_collection();
      return (
        /** @type {V[]} */
        is_array(collection) ? collection : collection == null ? [] : array_from(collection)
      );
    });
    if (dev_fallback_default) {
      tag(each_array, "{#each ...}");
    }
    var pending3 = /* @__PURE__ */ new Map();
    var runs = 0;
    function commit(batch) {
      if ((state2.effect.f & DESTROYED) !== 0) {
        return;
      }
      var previous_renderer = custom_renderers_flag ? push_renderer(renderer) : null;
      try {
        state2.pending.delete(batch);
        if (runs === 1) return;
        var array = get(each_array);
        state2.fallback = fallback2;
        reconcile(state2, array, anchor, flags2, get_key);
        if (fallback2 !== null) {
          if (array.length === 0) {
            if ((fallback2.f & EFFECT_OFFSCREEN) === 0) {
              resume_effect(fallback2);
            } else {
              fallback2.f ^= EFFECT_OFFSCREEN;
              move(fallback2, null, anchor);
            }
          } else {
            pause_effect(fallback2, () => {
              fallback2 = null;
            });
          }
        }
      } finally {
        if (custom_renderers_flag) pop_renderer(previous_renderer);
      }
      destroy_unselected();
    }
    function discard(batch) {
      state2.pending.delete(batch);
      if ((state2.effect.f & DESTROYED) === 0) {
        destroy_unselected();
      }
    }
    function destroy_unselected() {
      var selected;
      var effect3 = state2.effect.last;
      while (effect3 !== null) {
        var prev = effect3.prev;
        if ((effect3.f & BRANCH_EFFECT) !== 0 && effect3 !== fallback2) {
          if ((effect3.f & EFFECT_OFFSCREEN) === 0) break;
          selected ??= selected_effects(state2);
          if (!selected.has(effect3) && !is_outroing(state2, effect3)) {
            destroy_effect(effect3);
          }
        }
        effect3 = prev;
      }
    }
    var effect2 = block(() => {
      var first_run = ++runs === 1;
      var array = (
        /** @type {V[]} */
        get(each_array)
      );
      var length = array.length;
      let mismatch = false;
      if (hydrating) {
        var is_else = read_hydration_instruction(anchor) === HYDRATION_START_ELSE;
        if (is_else !== (length === 0)) {
          anchor = skip_nodes();
          set_hydrate_node(anchor);
          set_hydrating(false);
          mismatch = true;
        }
      }
      var keys = /* @__PURE__ */ new Set();
      var batch = (
        /** @type {Batch} */
        current_batch
      );
      var defer = should_defer_append() || async_mode_flag && batch?.started;
      for (var index2 = 0; index2 < length; index2 += 1) {
        if (hydrating && node_type(hydrate_node) === COMMENT_NODE && get_node_value(hydrate_node) === HYDRATION_END) {
          anchor = /** @type {Comment} */
          hydrate_node;
          mismatch = true;
          set_hydrating(false);
        }
        var value = array[index2];
        var key2 = get_key(value, index2);
        if (dev_fallback_default) {
          var key_again = get_key(value, index2);
          if (key2 !== key_again) {
            each_key_volatile({ index: String(index2), a: String(key2), b: String(key_again) });
          }
        }
        var item = first_run ? null : items.get(key2);
        if (item) {
          if (item.v) internal_set(item.v, value);
          if (item.i) internal_set(item.i, index2);
          if (defer) {
            batch.unskip_effect(item.e);
          }
        } else {
          item = create_item(
            items,
            first_run ? anchor : get_offscreen_anchor(),
            value,
            key2,
            index2,
            render_fn,
            flags2,
            get_collection
          );
          if (!first_run) {
            item.e.f |= EFFECT_OFFSCREEN;
          }
          if (defer) batch.unskip_new_effect(item.e);
          items.set(key2, item);
        }
        keys.add(key2);
      }
      if (length === 0 && fallback_fn && !fallback2) {
        if (first_run) {
          fallback2 = branch(() => fallback_fn(anchor));
        } else {
          fallback2 = branch(() => fallback_fn(get_offscreen_anchor()));
          fallback2.f |= EFFECT_OFFSCREEN;
          if (defer) batch.unskip_new_effect(fallback2);
        }
      }
      if (defer && fallback2 !== null) {
        if (length === 0) {
          batch.unskip_effect(fallback2);
        } else {
          batch.skip_effect(fallback2);
        }
      }
      if (length > keys.size) {
        if (dev_fallback_default) {
          validate_each_keys(array, get_key);
        } else {
          each_key_duplicate({ a: "", b: "", value: "" });
        }
      }
      if (hydrating && length > 0) {
        set_hydrate_node(skip_nodes());
      }
      if (!first_run || defer) {
        pending3.set(batch, keys);
        if (defer) {
          if (items.size !== keys.size) {
            for (const [key3, item2] of items) {
              if (!keys.has(key3)) {
                batch.skip_effect(item2.e);
              }
            }
          }
          batch.oncommit(commit);
          batch.ondiscard(discard);
        } else {
          commit(batch);
          if (!async_mode_flag && batch !== null && batch.has_skipped_branches) {
            for (const key3 of keys) {
              var selected = items.get(key3);
              if (selected !== void 0) {
                batch.unskip_effect(selected.e);
              }
            }
            if (length === 0 && fallback2 !== null) {
              batch.unskip_effect(fallback2);
            }
          }
        }
      }
      if (mismatch) {
        set_hydrating(true);
      }
      get(each_array);
    });
    var state2 = { effect: effect2, flags: flags2, items, pending: pending3, outrogroups: null, fallback: fallback2 };
    if (hydrating) {
      anchor = hydrate_node;
    }
  }
  function skip_to_branch(effect2) {
    while (effect2 !== null && (effect2.f & BRANCH_EFFECT) === 0) {
      effect2 = effect2.next;
    }
    return effect2;
  }
  function reconcile(state2, array, anchor, flags2, get_key) {
    var is_animated = (flags2 & EACH_IS_ANIMATED) !== 0;
    var length = array.length;
    var items = state2.items;
    var current = skip_to_branch(state2.effect.first);
    var seen;
    var prev = null;
    var to_animate;
    var matched = [];
    var stashed = [];
    var value;
    var key2;
    var effect2;
    var i;
    if (is_animated) {
      for (i = 0; i < length; i += 1) {
        value = array[i];
        key2 = get_key(value, i);
        effect2 = /** @type {EachItem} */
        items.get(key2).e;
        if ((effect2.f & EFFECT_OFFSCREEN) === 0) {
          effect2.nodes?.a?.measure();
          (to_animate ??= /* @__PURE__ */ new Set()).add(effect2);
        }
      }
    }
    for (i = 0; i < length; i += 1) {
      value = array[i];
      key2 = get_key(value, i);
      effect2 = /** @type {EachItem} */
      items.get(key2).e;
      if (state2.outrogroups !== null) {
        for (const group of state2.outrogroups) {
          group.pending.delete(effect2);
          group.done.delete(effect2);
        }
      }
      if ((effect2.f & INERT) !== 0) {
        resume_effect(effect2);
        if (is_animated) {
          effect2.nodes?.a?.unfix();
          (to_animate ??= /* @__PURE__ */ new Set()).delete(effect2);
        }
      }
      if ((effect2.f & EFFECT_OFFSCREEN) !== 0) {
        effect2.f ^= EFFECT_OFFSCREEN;
        if (is_animated) effect2.nodes?.a?.unfix();
        if (effect2 === current) {
          move(effect2, null, anchor);
          resume_effect(effect2);
        } else {
          var next2 = prev ? prev.next : current;
          if (effect2 === state2.effect.last) {
            state2.effect.last = effect2.prev;
          }
          if (effect2.prev) effect2.prev.next = effect2.next;
          if (effect2.next) effect2.next.prev = effect2.prev;
          link(state2, prev, effect2);
          link(state2, effect2, next2);
          move(effect2, next2, anchor);
          resume_effect(effect2);
          prev = effect2;
          matched = [];
          stashed = [];
          current = skip_to_branch(prev.next);
          continue;
        }
      }
      if (effect2 !== current) {
        if (seen !== void 0 && seen.has(effect2)) {
          if (matched.length < stashed.length) {
            var start = stashed[0];
            var j;
            prev = start.prev;
            var a = matched[0];
            var b = matched[matched.length - 1];
            for (j = 0; j < matched.length; j += 1) {
              move(matched[j], start, anchor);
            }
            for (j = 0; j < stashed.length; j += 1) {
              seen.delete(stashed[j]);
            }
            link(state2, a.prev, b.next);
            link(state2, prev, a);
            link(state2, b, start);
            current = start;
            prev = b;
            i -= 1;
            matched = [];
            stashed = [];
          } else {
            seen.delete(effect2);
            move(effect2, current, anchor);
            link(state2, effect2.prev, effect2.next);
            link(state2, effect2, prev === null ? state2.effect.first : prev.next);
            link(state2, prev, effect2);
            prev = effect2;
          }
          continue;
        }
        matched = [];
        stashed = [];
        while (current !== null && current !== effect2) {
          (seen ??= /* @__PURE__ */ new Set()).add(current);
          stashed.push(current);
          current = skip_to_branch(current.next);
        }
        if (current === null) {
          continue;
        }
      }
      if ((effect2.f & EFFECT_OFFSCREEN) === 0) {
        matched.push(effect2);
      }
      prev = effect2;
      current = skip_to_branch(effect2.next);
    }
    if (state2.outrogroups !== null) {
      for (const group of state2.outrogroups) {
        if (group.pending.size === 0) {
          destroy_effects(state2, array_from(group.done));
          state2.outrogroups?.delete(group);
        }
      }
      if (state2.outrogroups.size === 0) {
        state2.outrogroups = null;
      }
    }
    if (current !== null || seen !== void 0) {
      var to_destroy = [];
      if (seen !== void 0) {
        for (effect2 of seen) {
          if ((effect2.f & INERT) === 0) {
            to_destroy.push(effect2);
          }
        }
      }
      while (current !== null) {
        if ((current.f & (INERT | EFFECT_OFFSCREEN)) === 0 && current !== state2.fallback) {
          to_destroy.push(current);
        }
        current = skip_to_branch(current.next);
      }
      var destroy_length = to_destroy.length;
      if (destroy_length > 0) {
        var controlled_anchor = (flags2 & EACH_IS_CONTROLLED) !== 0 && length === 0 ? anchor : null;
        if (is_animated) {
          for (i = 0; i < destroy_length; i += 1) {
            var am = to_destroy[i].nodes?.a;
            am?.measure();
            am?.capture_size();
          }
          for (i = 0; i < destroy_length; i += 1) to_destroy[i].nodes?.a?.set_position();
          for (i = 0; i < destroy_length; i += 1) to_destroy[i].nodes?.a?.set_transform();
        }
        pause_effects(state2, to_destroy, controlled_anchor);
      }
    }
    if (is_animated) {
      queue_micro_task(() => {
        if (to_animate === void 0) return;
        for (effect2 of to_animate) {
          effect2.nodes?.a?.apply();
        }
      });
    }
  }
  function create_item(items, anchor, value, key2, index2, render_fn, flags2, get_collection) {
    var v = (flags2 & EACH_ITEM_REACTIVE) !== 0 ? (flags2 & EACH_ITEM_IMMUTABLE) === 0 ? mutable_source(value, false, false) : source(value) : null;
    var i = (flags2 & EACH_INDEX_REACTIVE) !== 0 ? source(index2) : null;
    if (dev_fallback_default && v) {
      v.trace = () => {
        get_collection()[i?.v ?? index2];
      };
    }
    return {
      v,
      i,
      e: branch(() => {
        render_fn(anchor, v ?? value, i ?? index2, get_collection);
        return () => {
          items.delete(key2);
        };
      })
    };
  }
  function move(effect2, next2, anchor) {
    if (!effect2.nodes) return;
    var node = effect2.nodes.start;
    var end = effect2.nodes.end;
    var dest = next2 && (next2.f & EFFECT_OFFSCREEN) === 0 ? (
      /** @type {EffectNodes} */
      next2.nodes.start
    ) : anchor;
    while (node !== null) {
      var next_node = (
        /** @type {TemplateNode} */
        get_next_sibling(node)
      );
      insert_before(dest, node);
      if (node === end) {
        return;
      }
      node = next_node;
    }
  }
  function link(state2, prev, next2) {
    if (prev === null) {
      state2.effect.first = next2;
    } else {
      prev.next = next2;
    }
    if (next2 === null) {
      state2.effect.last = prev;
    } else {
      next2.prev = prev;
    }
  }
  function validate_each_keys(array, key_fn) {
    const keys = /* @__PURE__ */ new Map();
    const length = array.length;
    for (let i = 0; i < length; i++) {
      const key2 = key_fn(array[i], i);
      if (keys.has(key2)) {
        const a = String(keys.get(key2));
        const b = String(i);
        let k = String(key2);
        if (k.startsWith("[object ")) k = null;
        each_key_duplicate(k === null ? { a, b } : { a, b, value: k });
      }
      keys.set(key2, i);
    }
  }

  // ../../node_modules/svelte/src/internal/client/dom/css.js
  function append_styles2(anchor, css) {
    effect(() => {
      anchor = active_effect?.parent?.nodes?.start ?? anchor;
      var root17 = anchor.getRootNode();
      var target = (
        /** @type {ShadowRoot} */
        root17.host ? (
          /** @type {ShadowRoot} */
          root17
        ) : (
          /** @type {Document} */
          root17.head ?? /** @type {Document} */
          root17.ownerDocument.head
        )
      );
      if (!/** @type {Element} */
      target.querySelector("#" + css.hash)) {
        const style = create_element("style");
        style.id = css.hash;
        set_text_content(style, css.code);
        append_child(target, style);
        if (dev_fallback_default) {
          register_style(css.hash, style);
        }
      }
    });
  }

  // ../../node_modules/svelte/src/internal/client/dom/elements/actions.js
  function action(dom, action2, get_value) {
    effect(() => {
      var payload = untrack(() => action2(dom, get_value?.()) || {});
      if (get_value && payload?.update) {
        var inited = false;
        var prev = (
          /** @type {any} */
          {}
        );
        render_effect(() => {
          var value = get_value();
          deep_read_state(value);
          if (inited && safe_not_equal(prev, value)) {
            prev = value;
            payload.update(value);
          }
        }, EFFECT_POST_COMMIT);
        inited = true;
      }
      if (payload?.destroy) {
        return () => (
          /** @type {Function} */
          payload.destroy()
        );
      }
    });
  }

  // ../../node_modules/svelte/src/internal/client/dom/elements/class.js
  function set_class(dom, is_html, value, hash2, prev_classes, next_classes) {
    var prev = (
      /** @type {any} */
      dom[CLASS_CACHE]
    );
    if (hydrating || prev !== value || prev === void 0 || // for edge case of `class={undefined}`
    // custom renderers only deal in attributes, so rather than toggling individual classes
    // (which would mean editing the `class` attribute), always set the whole thing
    custom_renderers_flag && current_renderer !== null) {
      var next_class_name = to_class(value, hash2, next_classes);
      if (!hydrating || next_class_name !== get_attribute(dom, "class")) {
        if (next_class_name == null) {
          remove_attribute(dom, "class");
        } else if (is_html) {
          dom.className = next_class_name;
        } else {
          set_attribute(dom, "class", next_class_name);
        }
      }
      dom[CLASS_CACHE] = value;
    } else if (next_classes && prev_classes !== next_classes) {
      for (var key2 in next_classes) {
        var is_present = !!next_classes[key2];
        if (prev_classes == null || is_present !== !!prev_classes[key2]) {
          class_list_toggle(
            /** @type {HTMLElement} */
            dom,
            key2,
            is_present
          );
        }
      }
    }
    return next_classes;
  }

  // ../../node_modules/svelte/src/internal/client/dom/elements/style.js
  function update_styles(dom, prev = {}, next2, priority) {
    for (var key2 in next2) {
      var value = next2[key2];
      if (prev[key2] !== value) {
        if (next2[key2] == null) {
          style_remove_property(
            /** @type {HTMLElement} */
            dom,
            key2
          );
        } else {
          style_set_property(
            /** @type {HTMLElement} */
            dom,
            key2,
            value,
            priority
          );
        }
      }
    }
  }
  function set_style(dom, value, prev_styles, next_styles) {
    var prev = (
      /** @type {any} */
      dom[STYLE_CACHE]
    );
    if (hydrating || prev !== value || custom_renderers_flag && current_renderer !== null) {
      var next_style_attr = to_style(value, next_styles);
      if (!hydrating || next_style_attr !== get_attribute(dom, "style")) {
        if (next_style_attr == null) {
          remove_attribute(dom, "style");
        } else {
          set_css_text(
            /** @type {HTMLElement} */
            dom,
            next_style_attr
          );
        }
      }
      dom[STYLE_CACHE] = value;
    } else if (next_styles) {
      if (Array.isArray(next_styles)) {
        update_styles(dom, prev_styles?.[0], next_styles[0]);
        update_styles(dom, prev_styles?.[1], next_styles[1], "important");
      } else {
        update_styles(dom, prev_styles, next_styles);
      }
    }
    return next_styles;
  }

  // ../../node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
  function set_selected(option, selected) {
    if (current_renderer) {
      set_renderer_property(current_renderer, option, "selected", selected);
      return;
    }
    if (selected) {
      if (!has_attribute(option, "selected")) {
        set_attribute(option, "selected", "");
      }
    } else {
      remove_attribute(option, "selected");
    }
  }
  function apply_default_select_value(select, preserve) {
    var value = select.__defaultValue;
    var multiple = select.multiple;
    var values = multiple ? value ?? [] : null;
    if (multiple && !is_array(values)) return;
    var index2 = select.selectedIndex;
    var selected = preserve && multiple ? new Set(select.selectedOptions) : null;
    for (var option of select.options) {
      var option_value = get_option_value(option);
      set_selected(
        option,
        multiple ? is_selected(
          /** @type {any[]} */
          values,
          option_value
        ) : is(option_value, value)
      );
    }
    if (!preserve) return;
    if (selected !== null) {
      for (option of select.options) {
        var was_selected = selected.has(option);
        if (option.selected !== was_selected) option.selected = was_selected;
      }
    } else if (select.selectedIndex !== index2) {
      select.selectedIndex = index2;
    }
  }
  function select_option(select, value, mounting = false) {
    if (select.multiple) {
      if (value == void 0) {
        return;
      }
      if (!is_array(value)) {
        return select_multiple_invalid_value();
      }
      for (var option of select.options) {
        option.selected = is_selected(value, get_option_value(option));
      }
      return;
    }
    for (option of select.options) {
      var option_value = get_option_value(option);
      if (is(option_value, value)) {
        if (select.size > 1 && !option.selected) {
          select.selectedIndex = option.index;
        } else {
          option.selected = true;
        }
        return;
      }
    }
    if (!mounting || value !== void 0) {
      select.selectedIndex = -1;
    }
  }
  function init_select(select) {
    var observer = new MutationObserver((entries) => {
      if (entries.every(is_selectedcontent_mutation)) return;
      if ("__defaultValue" in select) {
        apply_default_select_value(select, false);
      }
      if ("__value" in select) {
        select_option(select, select.__value);
      }
    });
    observer.observe(select, {
      // Listen to option element changes
      childList: true,
      subtree: true,
      // because of <optgroup>
      // Listen to option element value attribute changes
      // (doesn't get notified of select value changes,
      // because that property is not reflected as an attribute)
      attributes: true,
      attributeFilter: ["value"]
    });
    teardown(() => {
      observer.disconnect();
    });
  }
  function get_option_value(option) {
    if ("__value" in option) {
      return option.__value;
    } else {
      return option.value;
    }
  }
  function is_selectedcontent_mutation(entry) {
    if (
      /** @type {Element} */
      entry.target.closest("selectedcontent") !== null
    ) {
      return true;
    }
    if (entry.type === "childList") {
      var nodes = [...entry.addedNodes, ...entry.removedNodes];
      return nodes.length > 0 && nodes.every((node) => node.nodeName === "SELECTEDCONTENT");
    }
    return false;
  }

  // ../../node_modules/svelte/src/internal/client/dom/elements/attributes.js
  var IS_CUSTOM_ELEMENT = /* @__PURE__ */ Symbol("is custom element");
  var IS_HTML = /* @__PURE__ */ Symbol("is html");
  var LINK_TAG = IS_XHTML ? "link" : "LINK";
  function remove_input_defaults(input) {
    if (!hydrating) return;
    var already_removed = false;
    var remove_defaults = () => {
      if (already_removed) return;
      already_removed = true;
      if (has_attribute(input, "value")) {
        var value = input.value;
        var preserve_selection = /^(email|number|password|search|tel|text|url)$/.test(input.type);
        if (preserve_selection) input.value = value;
        set_attribute2(input, "value", null);
        if (!preserve_selection) input.value = value;
      }
      if (has_attribute(input, "checked")) {
        var checked = input.checked;
        set_attribute2(input, "checked", null);
        input.checked = checked;
      }
    };
    input[FORM_RESET_HANDLER] = remove_defaults;
    queue_micro_task(remove_defaults);
    add_form_reset_listener();
  }
  function set_property(element2, property, value) {
    var attributes = get_attributes(element2);
    if (property in attributes && attributes[property] === value) return;
    attributes[property] = value;
    element2[property] = value;
  }
  function set_value(element2, value) {
    var attributes = get_attributes(element2);
    if (attributes.value === (attributes.value = // treat null and undefined the same for the initial value
    value ?? void 0) || // Only skip when `value` is a string (e.g. `<input>` / `<textarea>`): numeric
    // getters like `progress.value` and `meter.value` return a clamped number (or `0`
    // when unset), so `element.value === value` can match even when the underlying
    // attribute is stale or missing.
    current_renderer == null && typeof value === "string" && /** @type {any} */
    element2.value === value) {
      return;
    }
    set_element_value(element2, value);
  }
  function set_checked(element2, checked) {
    var attributes = get_attributes(element2);
    if (attributes.checked === (attributes.checked = // treat null and undefined the same for the initial value
    checked ?? void 0)) {
      return;
    }
    set_element_checked(element2, checked);
  }
  function set_attribute2(element2, attribute, value, skip_warning) {
    var attributes = get_attributes(element2);
    if (hydrating) {
      attributes[attribute] = get_attribute(element2, attribute);
      if (attribute === "src" || attribute === "srcset" || attribute === "href" && node_name(element2) === LINK_TAG) {
        if (!skip_warning) {
          check_src_in_dev_hydration(element2, attribute, value ?? "");
        }
        return;
      }
    }
    var previous = attributes[attribute];
    if (previous === (attributes[attribute] = value)) return;
    if (value == null) {
      remove_attribute(element2, attribute);
    } else if (typeof value !== "string" && get_setters(element2).has(attribute)) {
      element2[attribute] = value;
    } else if (
      // while hydrating, skip a number or boolean whose string the server already rendered
      !(hydrating && (typeof value === "number" || typeof value === "boolean") && previous === String(value))
    ) {
      set_attribute(element2, attribute, value);
    }
  }
  function get_attributes(element2) {
    return (
      /** @type {Record<string | symbol, unknown>} **/
      /** @type {any} */
      element2[ATTRIBUTES_CACHE] ??= {
        [IS_CUSTOM_ELEMENT]: node_name(element2).includes("-"),
        [IS_HTML]: current_renderer == null && element2.namespaceURI === NAMESPACE_HTML
      }
    );
  }
  var setters_cache = /* @__PURE__ */ new Map();
  var empty_setters = /* @__PURE__ */ new Set();
  function get_setters(element2) {
    if (current_renderer) return empty_setters;
    var is2 = get_attribute(element2, "is");
    var cache_key = is2 || node_name(element2);
    var setters = setters_cache.get(cache_key);
    if (setters) return setters;
    setters = /* @__PURE__ */ new Set();
    if (!customElements || !(is2 || cache_key.includes("-")) || customElements.get(is2 || cache_key.toLowerCase())) {
      setters_cache.set(cache_key, setters);
    }
    var descriptors;
    var proto = element2;
    var element_proto = Element.prototype;
    while (element_proto !== proto) {
      descriptors = get_descriptors(proto);
      for (var key2 in descriptors) {
        if (descriptors[key2].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
        key2 !== "innerHTML" && key2 !== "textContent" && key2 !== "innerText") {
          setters.add(key2);
        }
      }
      proto = get_prototype_of(proto);
    }
    return setters;
  }
  function check_src_in_dev_hydration(element2, attribute, value) {
    if (!dev_fallback_default || current_renderer != null) return;
    if (attribute === "srcset" && srcset_url_equal(element2, value)) return;
    if (src_url_equal(get_attribute(element2, attribute) ?? "", value)) return;
    hydration_attribute_changed({
      attribute,
      html: element2.outerHTML.replace(element2.innerHTML, element2.innerHTML && "..."),
      value: String(value)
    });
  }
  function src_url_equal(element_src, url) {
    if (element_src === url || current_renderer != null) return true;
    return new URL(element_src, document.baseURI).href === new URL(url, document.baseURI).href;
  }
  function split_srcset(srcset) {
    return srcset.split(",").map((src) => src.trim().split(" ").filter(Boolean));
  }
  function srcset_url_equal(element2, srcset) {
    if (current_renderer != null) return true;
    var element_urls = split_srcset(element2.srcset);
    var urls = split_srcset(srcset);
    return urls.length === element_urls.length && urls.every(
      ([url, width], i) => width === element_urls[i][1] && // We need to test both ways because Vite will create an a full URL with
      // `new URL(asset, import.meta.url).href` for the client when `base: './'`, and the
      // relative URLs inside srcset are not automatically resolved to absolute URLs by
      // browsers (in contrast to img.src). This means both SSR and DOM code could
      // contain relative or absolute URLs.
      (src_url_equal(element_urls[i][0], url) || src_url_equal(url, element_urls[i][0]))
    );
  }

  // ../../node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
  function bind_value(input, get3, set2 = get3) {
    var batches = /* @__PURE__ */ new WeakSet();
    listen_to_event_and_reset_event(input, "input", async (is_reset) => {
      if (dev_fallback_default && input.type === "checkbox") {
        bind_invalid_checkbox_value();
      }
      var value = is_reset ? input.defaultValue : input.value;
      value = is_numberlike_input(input) ? to_number(value) : value;
      set2(value);
      if (current_batch !== null) {
        batches.add(current_batch);
      }
      await tick();
      if (value !== (value = get3())) {
        var start = input.selectionStart;
        var end = input.selectionEnd;
        var length = input.value.length;
        input.value = value ?? "";
        if (end !== null) {
          var new_length = input.value.length;
          if (start === end && end === length && new_length > length) {
            input.selectionStart = new_length;
            input.selectionEnd = new_length;
          } else {
            input.selectionStart = start;
            input.selectionEnd = Math.min(end, new_length);
          }
        }
      }
    });
    if (
      // If we are hydrating and the value has since changed,
      // then use the updated value from the input instead.
      hydrating && input.defaultValue !== input.value || // If defaultValue is set, then value == defaultValue
      // TODO Svelte 6: remove input.value check and set to empty string?
      untrack(get3) == null && input.value
    ) {
      set2(is_numberlike_input(input) ? to_number(input.value) : input.value);
      if (current_batch !== null) {
        batches.add(current_batch);
      }
    }
    render_effect(() => {
      if (dev_fallback_default && input.type === "checkbox") {
        bind_invalid_checkbox_value();
      }
      var value = get3();
      if (input === document.activeElement) {
        if (batches.has(
          /** @type {Batch} */
          view_batch
        )) {
          return;
        }
      }
      if (is_numberlike_input(input) && value === to_number(input.value)) {
        return;
      }
      if (input.type === "date" && !value && !input.value) {
        return;
      }
      if (value !== input.value) {
        input.value = value ?? "";
      }
    });
  }
  function bind_checked(input, get3, set2 = get3) {
    listen_to_event_and_reset_event(input, "change", (is_reset) => {
      var value = is_reset ? input.defaultChecked : input.checked;
      set2(value);
    });
    if (
      // If we are hydrating and the value has since changed,
      // then use the update value from the input instead.
      hydrating && input.defaultChecked !== input.checked || // If defaultChecked is set, then checked == defaultChecked
      untrack(get3) == null
    ) {
      set2(input.checked);
    }
    render_effect(() => {
      var value = get3();
      input.checked = Boolean(value);
    });
  }
  function is_numberlike_input(input) {
    var type = input.type;
    return type === "number" || type === "range";
  }
  function to_number(value) {
    return value === "" ? null : +value;
  }

  // ../../node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
  function is_bound_this(bound_value, element_or_component) {
    return bound_value === element_or_component || bound_value?.[STATE_SYMBOL] === element_or_component;
  }
  function bind_this(element_or_component = mark_as_component(), update2, get_value, get_parts) {
    var component_effect = (
      /** @type {ComponentContext} */
      component_context.r
    );
    var parent = (
      /** @type {Effect} */
      active_effect
    );
    effect(() => {
      var old_parts;
      var parts;
      render_effect(() => {
        old_parts = parts;
        parts = get_parts?.() || [];
        untrack(() => {
          if (!is_bound_this(get_value(...parts), element_or_component)) {
            update2(element_or_component, ...parts);
            if (old_parts && is_bound_this(get_value(...old_parts), element_or_component)) {
              update2(null, ...old_parts);
            }
          }
        });
      });
      return () => {
        let p = parent;
        while (p !== component_effect && p.parent !== null && p.parent.f & DESTROYING) {
          p = p.parent;
        }
        const teardown2 = () => {
          if (parts && is_bound_this(get_value(...parts), element_or_component)) {
            update2(null, ...parts);
          }
        };
        const original_teardown = p.teardown;
        p.teardown = () => {
          teardown2();
          original_teardown?.();
        };
      };
    });
    return element_or_component;
  }

  // ../../node_modules/svelte/src/internal/client/dom/legacy/event-modifiers.js
  function stopPropagation(fn) {
    return function(...args) {
      var event2 = (
        /** @type {Event} */
        args[0]
      );
      event2.stopPropagation();
      return fn?.apply(this, args);
    };
  }
  function preventDefault(fn) {
    return function(...args) {
      var event2 = (
        /** @type {Event} */
        args[0]
      );
      event2.preventDefault();
      return fn?.apply(this, args);
    };
  }

  // ../../node_modules/svelte/src/internal/client/dom/legacy/lifecycle.js
  function init(immutable = false) {
    const context = (
      /** @type {ComponentContextLegacy} */
      component_context
    );
    const callbacks = context.l.u;
    if (!callbacks) return;
    let props = () => deep_read_state(context.s);
    if (immutable) {
      let version = 0;
      let prev = (
        /** @type {Record<string, any>} */
        {}
      );
      const d = derived(() => {
        let changed = false;
        const props2 = context.s;
        for (const key2 in props2) {
          if (props2[key2] !== prev[key2]) {
            prev[key2] = props2[key2];
            changed = true;
          }
        }
        if (changed) version++;
        return version;
      });
      props = () => get(d);
    }
    if (callbacks.b.length) {
      user_pre_effect(() => {
        observe_all(context, props);
        run_all(callbacks.b);
      });
    }
    user_effect(() => {
      const fns = untrack(() => callbacks.m.map(run));
      return () => {
        for (const fn of fns) {
          if (typeof fn === "function") {
            fn();
          }
        }
      };
    });
    if (callbacks.a.length) {
      user_effect(() => {
        observe_all(context, props);
        run_all(callbacks.a);
      });
    }
  }
  function observe_all(context, props) {
    if (context.l.s) {
      for (const signal of context.l.s) get(signal);
    }
    props();
  }

  // ../../node_modules/svelte/src/internal/client/dom/legacy/misc.js
  function bubble_event($$props, event2) {
    var events = (
      /** @type {Record<string, Function[] | Function>} */
      $$props.$$events?.[event2.type]
    );
    var callbacks = is_array(events) ? events.slice() : events == null ? [] : [events];
    for (var fn of callbacks) {
      fn.call(this, event2);
    }
  }

  // ../../node_modules/svelte/src/internal/client/reactivity/store.js
  var legacy_is_updating_store = false;
  var is_store_binding = false;
  var IS_UNMOUNTED = /* @__PURE__ */ Symbol("unmounted");
  function store_get(store, store_name, stores) {
    const entry = stores[store_name] ??= {
      store: null,
      source: mutable_source(void 0),
      unsubscribe: noop
    };
    if (dev_fallback_default) {
      entry.source.label = store_name;
    }
    if (entry.store !== store && !(IS_UNMOUNTED in stores)) {
      entry.unsubscribe();
      entry.store = store ?? null;
      if (store == null) {
        entry.source.v = void 0;
        entry.unsubscribe = noop;
      } else {
        var is_synchronous_callback = true;
        entry.unsubscribe = subscribe_to_store(store, (v) => {
          if (is_synchronous_callback) {
            entry.source.v = v;
          } else {
            set(entry.source, v);
          }
        });
        is_synchronous_callback = false;
      }
    }
    if (store && IS_UNMOUNTED in stores) {
      return get2(store);
    }
    return get(entry.source);
  }
  function store_set(store, value) {
    update_with_flag(store, value);
    return value;
  }
  function setup_stores() {
    const stores = {};
    function cleanup() {
      teardown(() => {
        for (var store_name in stores) {
          const ref = stores[store_name];
          ref.unsubscribe();
        }
        define_property(stores, IS_UNMOUNTED, {
          enumerable: false,
          value: true
        });
      });
    }
    return [stores, cleanup];
  }
  function update_with_flag(store, value) {
    legacy_is_updating_store = true;
    try {
      store.set(value);
    } finally {
      legacy_is_updating_store = false;
    }
  }
  function capture_store_binding(fn) {
    var previous_is_store_binding = is_store_binding;
    try {
      is_store_binding = false;
      return [fn(), is_store_binding];
    } finally {
      is_store_binding = previous_is_store_binding;
    }
  }

  // ../../node_modules/svelte/src/internal/client/reactivity/props.js
  function prop(props, key2, flags2, fallback2) {
    var runes = !legacy_mode_flag || (flags2 & PROPS_IS_RUNES) !== 0;
    var bindable = (flags2 & PROPS_IS_BINDABLE) !== 0;
    var lazy = (flags2 & PROPS_IS_LAZY_INITIAL) !== 0;
    var fallback_value = (
      /** @type {V} */
      fallback2
    );
    var fallback_dirty = true;
    var fallback_signal = (
      /** @type {Derived<V> | undefined} */
      void 0
    );
    var get_fallback = () => {
      if (lazy && runes) {
        fallback_signal ??= derived(
          /** @type {() => V} */
          fallback2
        );
        return get(fallback_signal);
      }
      if (fallback_dirty) {
        fallback_dirty = false;
        fallback_value = lazy ? untrack(
          /** @type {() => V} */
          fallback2
        ) : (
          /** @type {V} */
          fallback2
        );
      }
      return fallback_value;
    };
    let setter;
    if (bindable) {
      var is_entry_props = STATE_SYMBOL in props || LEGACY_PROPS in props;
      setter = get_descriptor(props, key2)?.set ?? (is_entry_props && key2 in props ? (v) => props[key2] = v : void 0);
    }
    var initial_value;
    var is_store_sub = false;
    if (bindable) {
      [initial_value, is_store_sub] = capture_store_binding(() => (
        /** @type {V} */
        props[key2]
      ));
    } else {
      initial_value = /** @type {V} */
      props[key2];
    }
    if (initial_value === void 0 && fallback2 !== void 0) {
      initial_value = get_fallback();
      if (setter) {
        if (runes) props_invalid_value({ key: key2 });
        setter(initial_value);
      }
    }
    var getter;
    if (runes) {
      getter = () => {
        var value = (
          /** @type {V} */
          props[key2]
        );
        if (value === void 0) return get_fallback();
        fallback_dirty = true;
        return value;
      };
    } else {
      getter = () => {
        var value = (
          /** @type {V} */
          props[key2]
        );
        if (value !== void 0) {
          fallback_value = /** @type {V} */
          void 0;
        }
        return value === void 0 ? fallback_value : value;
      };
    }
    if (runes && (flags2 & PROPS_IS_UPDATED) === 0) {
      return getter;
    }
    if (setter) {
      var legacy_parent = props.$$legacy;
      return (
        /** @type {() => V} */
        (function(value, mutation) {
          if (arguments.length > 0) {
            if (!runes || !mutation || legacy_parent || is_store_sub) {
              setter(mutation ? getter() : value);
            }
            return value;
          }
          return getter();
        })
      );
    }
    var d = ((flags2 & PROPS_IS_IMMUTABLE) !== 0 ? derived : derived_safe_equal)(getter);
    if (dev_fallback_default) {
      d.label = key2;
    }
    if (bindable) get(d);
    var parent_effect = (
      /** @type {Effect} */
      active_effect
    );
    return (
      /** @type {() => V} */
      (function(value, mutation) {
        if (arguments.length > 0) {
          const new_value = mutation ? get(d) : runes && bindable ? proxy(value) : value;
          set(d, new_value);
          if (fallback_value !== void 0) {
            fallback_value = new_value;
          }
          return value;
        }
        if ((parent_effect.f & DESTROYED) !== 0) {
          return d.v;
        }
        return get(d);
      })
    );
  }

  // ../../node_modules/svelte/src/legacy/legacy-client.js
  function createClassComponent(options) {
    return new Svelte4Component(options);
  }
  var Svelte4Component = class {
    /** @type {any} */
    #events;
    /** @type {Record<string, any>} */
    #instance;
    /**
     * @param {ComponentConstructorOptions & {
     *  component: any;
     * }} options
     */
    constructor(options) {
      var sources = /* @__PURE__ */ new Map();
      var add_source = (key2, value) => {
        var s = mutable_source(value, false, false);
        sources.set(key2, s);
        return s;
      };
      const props = new Proxy(
        { ...options.props || {}, $$events: {} },
        {
          get(target, prop2) {
            return get(sources.get(prop2) ?? add_source(prop2, Reflect.get(target, prop2)));
          },
          has(target, prop2) {
            if (prop2 === LEGACY_PROPS) return true;
            get(sources.get(prop2) ?? add_source(prop2, Reflect.get(target, prop2)));
            return Reflect.has(target, prop2);
          },
          set(target, prop2, value) {
            set(sources.get(prop2) ?? add_source(prop2, value), value);
            return Reflect.set(target, prop2, value);
          }
        }
      );
      const render_options = {
        target: options.target,
        anchor: options.anchor,
        props,
        context: options.context,
        intro: options.intro ?? false,
        recover: options.recover,
        transformError: options.transformError
      };
      this.#instance = options.hydrate ? hydrate(options.component, render_options) : mount(options.component, render_options);
      if (!async_mode_flag && (!options?.props?.$$host || options.sync === false)) {
        flushSync();
      }
      this.#events = props.$$events;
      for (const key2 of Object.keys(this.#instance)) {
        if (key2 === "$set" || key2 === "$destroy" || key2 === "$on") continue;
        define_property(this, key2, {
          get() {
            return this.#instance[key2];
          },
          /** @param {any} value */
          set(value) {
            this.#instance[key2] = value;
          },
          enumerable: true
        });
      }
      this.#instance.$set = /** @param {Record<string, any>} next */
      (next2) => {
        Object.assign(props, next2);
      };
      this.#instance.$destroy = () => {
        unmount(this.#instance);
      };
    }
    /** @param {Record<string, any>} props */
    $set(props) {
      this.#instance.$set(props);
    }
    /**
     * @param {string} event
     * @param {(...args: any[]) => any} callback
     * @returns {any}
     */
    $on(event2, callback) {
      this.#events[event2] = this.#events[event2] || [];
      const cb = (...args) => callback.call(this, ...args);
      this.#events[event2].push(cb);
      return () => {
        this.#events[event2] = this.#events[event2].filter(
          /** @param {any} fn */
          (fn) => fn !== cb
        );
      };
    }
    $destroy() {
      this.#instance.$destroy();
    }
  };

  // ../../node_modules/svelte/src/internal/client/dom/elements/custom-element.js
  var SvelteElement;
  if (typeof HTMLElement === "function") {
    SvelteElement = class extends HTMLElement {
      /** The Svelte component constructor */
      $$ctor;
      /** Slots */
      $$s;
      /** @type {any} The Svelte component instance */
      $$c;
      /** Whether or not the custom element is connected */
      $$cn = false;
      /** @type {Record<string, any>} Component props data */
      $$d = {};
      /** `true` if currently in the process of reflecting component props back to attributes */
      $$r = false;
      /** @type {Record<string, CustomElementPropDefinition>} Props definition (name, reflected, type etc) */
      $$p_d = {};
      /** @type {Record<string, Array<{ listener: EventListenerOrEventListenerObject, capture: boolean }>>} Event listeners */
      $$l = /* @__PURE__ */ Object.create(null);
      /** @type {Map<EventListenerOrEventListenerObject, Function>} Event listener unsubscribe functions */
      $$l_u = /* @__PURE__ */ new Map();
      /** @type {any} The managed render effect for reflecting attributes */
      $$me;
      /** @type {ShadowRoot | null} The ShadowRoot of the custom element */
      $$shadowRoot = null;
      /**
       * @param {*} $$componentCtor
       * @param {*} $$slots
       * @param {ShadowRootInit | undefined} shadow_root_init
       */
      constructor($$componentCtor, $$slots, shadow_root_init) {
        super();
        this.$$ctor = $$componentCtor;
        this.$$s = $$slots;
        if (shadow_root_init) {
          this.$$shadowRoot = this.attachShadow(shadow_root_init);
        }
      }
      /**
       * @param {string} type
       * @param {EventListenerOrEventListenerObject} listener
       * @param {boolean | AddEventListenerOptions} [options]
       */
      addEventListener(type, listener, options) {
        (this.$$l[type] ??= []).push({ listener, capture: get_capture(options) });
        if (this.$$c) {
          const unsub = this.$$c.$on(type, listener);
          this.$$l_u.set(listener, unsub);
        }
        super.addEventListener(type, listener, options);
      }
      /**
       * @param {string} type
       * @param {EventListenerOrEventListenerObject} listener
       * @param {boolean | AddEventListenerOptions} [options]
       */
      removeEventListener(type, listener, options) {
        super.removeEventListener(type, listener, options);
        if (this.$$c) {
          const unsub = this.$$l_u.get(listener);
          if (unsub) {
            unsub();
            this.$$l_u.delete(listener);
          }
        }
        if (this.$$l[type]) {
          const capture2 = get_capture(options);
          this.$$l[type] = this.$$l[type].filter(
            (entry) => entry.listener !== listener || entry.capture !== capture2
          );
        }
      }
      async connectedCallback() {
        this.$$cn = true;
        if (!this.$$c) {
          let create_slot = function(name) {
            return (anchor) => {
              const slot2 = create_element("slot");
              if (name !== "default") slot2.name = name;
              append(anchor, slot2);
            };
          };
          await Promise.resolve();
          if (!this.$$cn || this.$$c) {
            return;
          }
          const $$slots = {};
          const existing_slots = get_custom_elements_slots(this);
          for (const name of this.$$s) {
            if (name in existing_slots) {
              if (name === "default" && !this.$$d.children) {
                this.$$d.children = create_slot(name);
                $$slots.default = true;
              } else {
                $$slots[name] = create_slot(name);
              }
            }
          }
          for (const attribute of this.attributes) {
            const name = this.$$g_p(attribute.name);
            if (!(name in this.$$d)) {
              this.$$d[name] = get_custom_element_value(name, attribute.value, this.$$p_d, "toProp");
            }
          }
          for (const key2 in this.$$p_d) {
            if (!(key2 in this.$$d) && this[key2] !== void 0) {
              this.$$d[key2] = this[key2];
              delete this[key2];
            }
          }
          this.$$c = createClassComponent({
            component: this.$$ctor,
            target: this.$$shadowRoot || this,
            props: {
              ...this.$$d,
              $$slots,
              $$host: this
            }
          });
          this.$$me = effect_root(() => {
            render_effect(() => {
              this.$$r = true;
              for (const key2 of object_keys(this.$$c)) {
                if (!this.$$p_d[key2]?.reflect) continue;
                this.$$d[key2] = this.$$c[key2];
                const attribute_value = get_custom_element_value(
                  key2,
                  this.$$d[key2],
                  this.$$p_d,
                  "toAttribute"
                );
                if (attribute_value == null) {
                  this.removeAttribute(this.$$p_d[key2].attribute || key2);
                } else {
                  this.setAttribute(this.$$p_d[key2].attribute || key2, attribute_value);
                }
              }
              this.$$r = false;
            });
          });
          for (const type in this.$$l) {
            for (const { listener } of this.$$l[type]) {
              const unsub = this.$$c.$on(type, listener);
              this.$$l_u.set(listener, unsub);
            }
          }
          this.$$l = /* @__PURE__ */ Object.create(null);
        }
      }
      // We don't need this when working within Svelte code, but for compatibility of people using this outside of Svelte
      // and setting attributes through setAttribute etc, this is helpful
      /**
       * @param {string} attr
       * @param {string} _oldValue
       * @param {string} newValue
       */
      attributeChangedCallback(attr2, _oldValue, newValue) {
        if (this.$$r) return;
        attr2 = this.$$g_p(attr2);
        this.$$d[attr2] = get_custom_element_value(attr2, newValue, this.$$p_d, "toProp");
        this.$$c?.$set({ [attr2]: this.$$d[attr2] });
      }
      disconnectedCallback() {
        this.$$cn = false;
        Promise.resolve().then(() => {
          if (!this.$$cn && this.$$c) {
            this.$$c.$destroy();
            this.$$me();
            this.$$c = void 0;
          }
        });
      }
      /**
       * @param {string} attribute_name
       */
      $$g_p(attribute_name) {
        return object_keys(this.$$p_d).find(
          (key2) => this.$$p_d[key2].attribute === attribute_name || !this.$$p_d[key2].attribute && key2.toLowerCase() === attribute_name
        ) || attribute_name;
      }
    };
  }
  function get_capture(options) {
    return typeof options === "boolean" ? options : !!options?.capture;
  }
  function get_custom_element_value(prop2, value, props_definition, transform) {
    const type = props_definition[prop2]?.type;
    value = type === "Boolean" && typeof value !== "boolean" ? value != null : value;
    if (!transform || !props_definition[prop2]) {
      return value;
    } else if (transform === "toAttribute") {
      switch (type) {
        case "Object":
        case "Array":
          return value == null ? null : JSON.stringify(value);
        case "Boolean":
          return value ? "" : null;
        case "Number":
          return value == null ? null : value;
        default:
          return value;
      }
    } else {
      switch (type) {
        case "Object":
        case "Array":
          return value && JSON.parse(value);
        case "Boolean":
          return value;
        // conversion already handled above
        case "Number":
          return value != null ? +value : value;
        default:
          return value;
      }
    }
  }
  function get_custom_elements_slots(element2) {
    const result = {};
    element2.childNodes.forEach((node) => {
      result[
        /** @type {Element} node */
        node.slot || "default"
      ] = true;
    });
    return result;
  }

  // lib/trade/components/item/CdnImage.svelte
  var root = from_html(`<img referrerpolicy="no-referrer"/>`);
  function CdnImage($$anchor, $$props) {
    let alt = prop($$props, "alt", 3, ""), className = prop($$props, "className", 3, ""), loading = prop($$props, "loading", 3, "lazy");
    const url = user_derived(() => Lens.imageURL($$props.src));
    var fragment = comment();
    var node = first_child(fragment);
    {
      var consequent = ($$anchor2) => {
        var img = root();
        template_effect(() => {
          set_class(img, 1, clsx(className()));
          set_attribute2(img, "src", get(url));
          set_attribute2(img, "alt", alt());
          set_attribute2(img, "loading", loading());
        });
        event("error", img, (e) => e.currentTarget.hidden = true);
        replay_events(img);
        append($$anchor2, img);
      };
      if_block(node, ($$render) => {
        if (get(url)) $$render(consequent);
      });
    }
    append($$anchor, fragment);
  }

  // lib/settings/ExchangeInputs.svelte
  var root2 = from_svg(`<path d="M7 1 L1 6 L7 11"></path>`);
  var root_1 = from_svg(`<path d="M57 1 L63 6 L57 11"></path>`);
  var root_2 = from_svg(`<path d="M1 6 H22"></path><path d="M42 6 H63"></path>`, 1);
  var root_3 = from_svg(`<path d="M1 6 H63"></path>`);
  var root_4 = from_html(`<div role="group"><input class="ex-input svelte-c3fcue" type="text" inputmode="decimal" autocomplete="off" placeholder="-" aria-label="Selected currency amount"/> <span class="ex-arrow svelte-c3fcue" aria-hidden="true"><svg viewBox="0 0 64 12" width="64" height="12" class="svelte-c3fcue"><!><!><!></svg> <!></span> <input class="ex-input svelte-c3fcue" type="text" inputmode="decimal" autocomplete="off" placeholder="-" aria-label="Other currency amount"/></div>`);
  var $$css = {
    hash: "svelte-c3fcue",
    code: ".ex-inputs.svelte-c3fcue {display:grid;grid-template-columns:72px 64px 72px;column-gap:3px;align-items:center;justify-content:center;width:max-content;font-family:var(--font-styled);}.ex-input.svelte-c3fcue {width:72px;min-width:72px;max-width:72px;height:24px;padding:1px 6px;background:#000000;border:1px solid var(--color-mod-pseudo);border-radius:0;color:var(--colour-value-default, #ffffff);font-family:var(--font-styled);font-size:var(--font-size-sm);line-height:var(--leading-normal);font-variant-numeric:tabular-nums;text-align:center;outline:none;}.ex-input.svelte-c3fcue:hover,\n  .ex-input.svelte-c3fcue:focus {border-color:var(--colour-value-default, #ffffff);}.ex-inputs.custom.svelte-c3fcue .ex-input:where(.svelte-c3fcue) {border-color:var(--color-mod-fractured);color:var(--color-rarity-currency);}.ex-arrow.svelte-c3fcue {position:relative;display:flex;align-items:center;justify-content:center;width:64px;opacity:0.9;}.ex-arrow.svelte-c3fcue svg:where(.svelte-c3fcue) {display:block;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;}.ex-arrow.svelte-c3fcue .ex-via {position:absolute;left:50%;top:50%;width:20px;height:20px;transform:translate(-50%, -50%);object-fit:contain;}"
  };
  function ExchangeInputs($$anchor, $$props) {
    push($$props, true);
    append_styles2($$anchor, $$css);
    const fmt = (n) => n === null ? "" : String(Number(n.toPrecision(4)));
    let lText = state("");
    let rText = state("");
    let focused = state(false);
    user_effect(() => {
      const l = fmt($$props.left);
      const r = fmt($$props.right);
      if (!get(focused)) {
        set(lText, l, true);
        set(rText, r, true);
      }
    });
    function sanitize(v) {
      let out = v.replace(/[^0-9.]/g, "");
      const i = out.indexOf(".");
      if (i !== -1) out = out.slice(0, i + 1) + out.slice(i + 1).replace(/\./g, "");
      return out;
    }
    function onInput(e, side) {
      const el = e.currentTarget;
      const clean = sanitize(el.value);
      if (clean !== el.value) el.value = clean;
      if (side === "l") set(lText, clean, true);
      else set(rText, clean, true);
    }
    function commit() {
      const lt = get(lText).trim();
      const rt = get(rText).trim();
      if (lt === fmt($$props.left) && rt === fmt($$props.right)) return;
      if (lt === "" || rt === "") {
        $$props.onCommit(null, null);
        return;
      }
      const l = Number(lt);
      const r = Number(rt);
      if (!Number.isFinite(l) || !Number.isFinite(r) || l <= 0 || r <= 0) return;
      $$props.onCommit(l, r);
    }
    function handleFocusOut(e) {
      const next2 = e.relatedTarget;
      if (next2 && e.currentTarget.contains(next2)) return;
      commit();
      set(focused, false);
    }
    function handleKeydown(e) {
      const el = e.target;
      if (e.key === "Enter") {
        el.blur();
      } else if (e.key === "Escape") {
        e.stopPropagation();
        set(lText, fmt($$props.left), true);
        set(rText, fmt($$props.right), true);
        el.blur();
      }
    }
    var div = root_4();
    let classes;
    let styles;
    var input = child(div);
    remove_input_defaults(input);
    var span = sibling(input, 2);
    var svg = child(span);
    var node = child(svg);
    {
      var consequent = ($$anchor2) => {
        var path = root2();
        append($$anchor2, path);
      };
      if_block(node, ($$render) => {
        if ($$props.arrow === "\u2190" || $$props.arrow === "\u2194") $$render(consequent);
      });
    }
    var node_1 = sibling(node);
    {
      var consequent_1 = ($$anchor2) => {
        var path_1 = root_1();
        append($$anchor2, path_1);
      };
      if_block(node_1, ($$render) => {
        if ($$props.arrow === "\u2192" || $$props.arrow === "\u2194") $$render(consequent_1);
      });
    }
    var node_2 = sibling(node_1);
    {
      var consequent_2 = ($$anchor2) => {
        var fragment = root_2();
        next();
        append($$anchor2, fragment);
      };
      var alternate = ($$anchor2) => {
        var path_2 = root_3();
        append($$anchor2, path_2);
      };
      if_block(node_2, ($$render) => {
        if ($$props.viaIcon) $$render(consequent_2);
        else $$render(alternate, -1);
      });
    }
    reset(svg);
    var node_3 = sibling(svg, 2);
    {
      var consequent_3 = ($$anchor2) => {
        {
          let $0 = user_derived(() => $$props.viaName ?? "proxy");
          CdnImage($$anchor2, {
            get src() {
              return $$props.viaIcon;
            },
            get alt() {
              return get($0);
            },
            className: "ex-via",
            loading: "lazy"
          });
        }
      };
      if_block(node_3, ($$render) => {
        if ($$props.viaIcon) $$render(consequent_3);
      });
    }
    reset(span);
    var input_1 = sibling(span, 2);
    remove_input_defaults(input_1);
    reset(div);
    template_effect(() => {
      classes = set_class(div, 1, "ex-inputs svelte-c3fcue", null, classes, { custom: !!$$props.custom });
      styles = set_style(div, "", styles, { "grid-row": $$props.gridRow, "grid-column": 2 });
      set_value(input, get(lText));
      set_value(input_1, get(rText));
    });
    delegated("focusin", div, () => set(focused, true));
    delegated("focusout", div, handleFocusOut);
    delegated("input", input, (e) => onInput(e, "l"));
    delegated("keydown", input, handleKeydown);
    delegated("input", input_1, (e) => onInput(e, "r"));
    delegated("keydown", input_1, handleKeydown);
    append($$anchor, div);
    pop();
  }
  delegate(["focusin", "focusout", "input", "keydown"]);

  // lib/settings/ExchangeRow.svelte
  var root3 = from_html(`<option> </option>`);
  var root_12 = from_html(`<select class="st-select ex-life svelte-1tf4fcp" aria-label="Custom ratio lifetime"></select> <button type="button" class="st-btn ex-reset svelte-1tf4fcp" aria-label="Remove custom ratio">\u2715</button>`, 1);
  var root_22 = from_html(`<span class="ex-age svelte-1tf4fcp"> </span>`);
  var root_32 = from_html(`<!> <div class="ex-end svelte-1tf4fcp"><!></div>`, 1);
  var root_42 = from_html(`<div class="ex-row svelte-1tf4fcp"><div class="ex-cur ex-cur-left svelte-1tf4fcp"><span class="svelte-1tf4fcp"> </span> <!></div> <div class="ex-cur ex-cur-right svelte-1tf4fcp"><!> <span class="svelte-1tf4fcp"> </span></div> <!></div>`);
  var $$css2 = {
    hash: "svelte-1tf4fcp",
    code: ".ex-row.svelte-1tf4fcp {display:grid;grid-template-columns:minmax(90px, 1fr) max-content minmax(90px, 1fr)\n      minmax(0, 210px);column-gap:8px;row-gap:4px;align-items:center;padding:2px 0;}.ex-cur.svelte-1tf4fcp {display:flex;align-items:center;align-self:center;gap:6px;min-width:0;font-size:var(--font-size-default);}.ex-cur.svelte-1tf4fcp span:where(.svelte-1tf4fcp) {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.ex-cur-left.svelte-1tf4fcp {justify-content:flex-end;text-align:right;}.ex-cur-right.svelte-1tf4fcp {justify-content:flex-start;}.ex-row.svelte-1tf4fcp .ex-icon {width:24px;height:24px;object-fit:contain;flex-shrink:0;}.ex-end.svelte-1tf4fcp {display:flex;align-items:center;justify-content:flex-end;gap:6px;min-width:0;}.ex-age.svelte-1tf4fcp {font-size:var(--font-size-default);opacity:0.6;}.ex-life.svelte-1tf4fcp {max-width:150px;min-width:0;font-size:var(--font-size-default);}.ex-reset.svelte-1tf4fcp {padding:2px 6px;flex:none;}"
  };
  function ExchangeRow($$anchor, $$props) {
    push($$props, true);
    append_styles2($$anchor, $$css2);
    const total = user_derived(() => Math.max($$props.rows.length, 1));
    var div = root_42();
    var div_1 = child(div);
    var span = child(div_1);
    var text2 = only_child(span, true);
    var node = sibling(span, 2);
    {
      var consequent = ($$anchor2) => {
        CdnImage($$anchor2, {
          get src() {
            return $$props.leftIcon;
          },
          get alt() {
            return $$props.leftName;
          },
          className: "ex-icon",
          loading: "lazy"
        });
      };
      if_block(node, ($$render) => {
        if ($$props.leftIcon) $$render(consequent);
      });
    }
    reset(div_1);
    var div_2 = sibling(div_1, 2);
    var node_1 = child(div_2);
    {
      var consequent_1 = ($$anchor2) => {
        CdnImage($$anchor2, {
          get src() {
            return $$props.rightIcon;
          },
          get alt() {
            return $$props.rightName;
          },
          className: "ex-icon",
          loading: "lazy"
        });
      };
      if_block(node_1, ($$render) => {
        if ($$props.rightIcon) $$render(consequent_1);
      });
    }
    var span_1 = sibling(node_1, 2);
    var text_1 = only_child(span_1, true);
    reset(div_2);
    var node_2 = sibling(div_2, 2);
    each(node_2, 19, () => $$props.rows, (row) => row.id, ($$anchor2, row, i) => {
      var fragment_2 = root_32();
      var node_3 = first_child(fragment_2);
      {
        let $0 = user_derived(() => get(i) + 1);
        ExchangeInputs(node_3, {
          get gridRow() {
            return get($0);
          },
          get arrow() {
            return get(row).arrow;
          },
          get left() {
            return get(row).left;
          },
          get right() {
            return get(row).right;
          },
          get custom() {
            return get(row).custom;
          },
          get viaIcon() {
            return get(row).viaIcon;
          },
          get viaName() {
            return get(row).viaName;
          },
          onCommit: (l, r) => $$props.onCommit(get(row).id, l, r)
        });
      }
      var div_3 = sibling(node_3, 2);
      var node_4 = child(div_3);
      {
        var consequent_2 = ($$anchor3) => {
          var fragment_3 = root_12();
          var select = first_child(fragment_3);
          each(select, 21, () => LIFETIME_OPTIONS, index, ($$anchor4, o) => {
            var option = root3();
            var text_2 = only_child(option, true);
            var option_value = {};
            template_effect(() => {
              set_selected(option, get(o).id === get(row).custom.lifetime);
              set_text(text_2, get(o).label);
              if (option_value !== (option_value = get(o).id)) {
                option.value = (option.__value = option_value) ?? "";
              }
            });
            append($$anchor4, option);
          });
          reset(select);
          var button = sibling(select, 2);
          delegated("change", select, (e) => $$props.onLifetime(get(row).id, e.currentTarget.value));
          delegated("click", button, () => $$props.onCommit(get(row).id, null, null));
          append($$anchor3, fragment_3);
        };
        var consequent_3 = ($$anchor3) => {
          var span_2 = root_22();
          var text_3 = only_child(span_2, true);
          template_effect(() => set_text(text_3, get(row).age));
          append($$anchor3, span_2);
        };
        if_block(node_4, ($$render) => {
          if (get(row).custom) $$render(consequent_2);
          else if (get(row).age) $$render(consequent_3, 1);
        });
      }
      reset(div_3);
      template_effect(() => set_style(div_3, `grid-column: 4; grid-row: ${get(i) + 1};`));
      append($$anchor2, fragment_2);
    });
    reset(div);
    template_effect(() => {
      set_style(div_1, `grid-column: 1; grid-row: 1 / span ${get(total) ?? ""};`);
      set_text(text2, $$props.leftName);
      set_style(div_2, `grid-column: 3; grid-row: 1 / span ${get(total) ?? ""};`);
      set_text(text_1, $$props.rightName);
    });
    append($$anchor, div);
    pop();
  }
  delegate(["change", "click"]);

  // lib/settings/ComboSelect.svelte
  var root_13 = from_html(`<li role="option"><!> <span class="cb-name svelte-bwgsik"> </span></li>`);
  var root_23 = from_html(`<ul class="cb-dropdown pob-dropdown svelte-bwgsik" role="listbox"></ul>`);
  var root_33 = from_html(`<div class="cb-wrapper svelte-bwgsik"><button type="button" class="cb-trigger pob-trigger svelte-bwgsik" aria-haspopup="listbox"><!> <span class="cb-name svelte-bwgsik"> </span> <span class="cb-caret svelte-bwgsik" aria-hidden="true">\u25BE</span></button> <!></div>`);
  var $$css3 = {
    hash: "svelte-bwgsik",
    code: '.cb-wrapper.svelte-bwgsik {position:relative;display:inline-block;z-index:40;}.cb-trigger.svelte-bwgsik {gap:6px;padding-right:6px;}.cb-name.svelte-bwgsik {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.cb-caret.svelte-bwgsik {color:var(--color-tier-neutral);font-size:10px;line-height:1;}.cb-trigger.svelte-bwgsik:hover:not(:disabled) .cb-caret:where(.svelte-bwgsik),\n  .cb-trigger[aria-expanded="true"].svelte-bwgsik .cb-caret:where(.svelte-bwgsik) {color:var(--colour-value-default, #ffffff);}.cb-wrapper.svelte-bwgsik .cb-icon {width:18px;height:18px;object-fit:contain;flex-shrink:0;}.cb-dropdown.svelte-bwgsik {width:max-content;max-width:320px;}'
  };
  function ComboSelect($$anchor, $$props) {
    push($$props, true);
    append_styles2($$anchor, $$css3);
    onMount(() => {
      const root18 = Lens.settingsRoot;
      root18.addEventListener("pointerdown", handleWindowPointerDown);
      return () => root18.removeEventListener("pointerdown", handleWindowPointerDown);
    });
    let disabled = prop($$props, "disabled", 3, false), minWidth = prop($$props, "minWidth", 3, 140);
    let open = state(false);
    let highlighted = state(-1);
    let root17 = state(void 0);
    let trigger = state(void 0);
    let listEl = state(void 0);
    const selected = user_derived(() => $$props.options.find((o) => o.id === $$props.value));
    async function scrollHighlightedIntoView() {
      await tick();
      get(listEl)?.querySelector("li.highlighted")?.scrollIntoView({ block: "nearest" });
    }
    function openList() {
      if (disabled() || $$props.options.length === 0) return;
      set(open, true);
      set(highlighted, Math.max(0, $$props.options.findIndex((o) => o.id === $$props.value)), true);
      scrollHighlightedIntoView();
    }
    function closeList() {
      set(open, false);
      set(highlighted, -1);
    }
    function pick(optId) {
      closeList();
      if (optId !== $$props.value) $$props.onSelect(optId);
    }
    function move2(dir) {
      const n = $$props.options.length;
      if (n === 0) return;
      set(highlighted, (get(highlighted) + dir + n) % n);
      scrollHighlightedIntoView();
    }
    function handleKeydown(e) {
      if (disabled()) return;
      if (!get(open)) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          e.stopPropagation();
          openList();
        }
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        e.stopPropagation();
        move2(1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        e.stopPropagation();
        move2(-1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        e.stopPropagation();
        if (get(highlighted) >= 0 && get(highlighted) < $$props.options.length) {
          pick($$props.options[get(highlighted)].id);
        } else {
          closeList();
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeList();
      } else if (e.key === "Tab") {
        closeList();
      }
    }
    function handleWindowPointerDown(e) {
      if (get(open) && get(root17) && !get(root17).contains(e.target)) closeList();
    }
    var div = root_33();
    let styles;
    var button = child(div);
    var node = child(button);
    {
      var consequent = ($$anchor2) => {
        CdnImage($$anchor2, {
          get src() {
            return get(selected).image;
          },
          get alt() {
            return get(selected).name;
          },
          className: "cb-icon",
          loading: "lazy"
        });
      };
      if_block(node, ($$render) => {
        if (get(selected)?.image) $$render(consequent);
      });
    }
    var span = sibling(node, 2);
    var text2 = only_child(span, true);
    next(2);
    reset(button);
    bind_this(button, ($$value) => set(trigger, $$value), () => get(trigger));
    var node_1 = sibling(button, 2);
    {
      var consequent_2 = ($$anchor2) => {
        var ul = root_23();
        each(ul, 23, () => $$props.options, (o) => o.id, ($$anchor3, o, i) => {
          var li = root_13();
          let classes;
          var node_2 = child(li);
          {
            var consequent_1 = ($$anchor4) => {
              CdnImage($$anchor4, {
                get src() {
                  return get(o).image;
                },
                get alt() {
                  return get(o).name;
                },
                className: "cb-icon",
                loading: "lazy"
              });
            };
            if_block(node_2, ($$render) => {
              if (get(o).image) $$render(consequent_1);
            });
          }
          var span_1 = sibling(node_2, 2);
          var text_1 = only_child(span_1, true);
          reset(li);
          template_effect(() => {
            set_attribute2(li, "aria-selected", get(o).id === $$props.value);
            classes = set_class(li, 1, "", null, classes, {
              highlighted: get(highlighted) === get(i),
              selected: get(o).id === $$props.value
            });
            set_text(text_1, get(o).name);
          });
          delegated("mousedown", li, (e) => {
            e.preventDefault();
            pick(get(o).id);
          });
          event("mouseenter", li, () => set(highlighted, get(i), true));
          append($$anchor3, li);
        });
        reset(ul);
        bind_this(ul, ($$value) => set(listEl, $$value), () => get(listEl));
        event("wheel", ul, (e) => e.stopPropagation());
        append($$anchor2, ul);
      };
      if_block(node_1, ($$render) => {
        if (get(open) && $$props.options.length > 0) $$render(consequent_2);
      });
    }
    reset(div);
    bind_this(div, ($$value) => set(root17, $$value), () => get(root17));
    template_effect(() => {
      styles = set_style(div, "", styles, { "min-width": `${minWidth() ?? ""}px` });
      set_attribute2(button, "id", $$props.id);
      set_attribute2(button, "aria-expanded", get(open));
      set_property(button, "disabled", disabled());
      set_text(text2, get(selected)?.name ?? $$props.value);
    });
    delegated("click", button, () => get(open) ? closeList() : openList());
    delegated("keydown", button, handleKeydown);
    append($$anchor, div);
    pop();
  }
  delegate(["click", "keydown", "mousedown"]);

  // lib/settings/ExchangeTab.svelte
  var root4 = from_html(`<p class="ex-empty svelte-1up3wz2">No market data loaded for this league. Values show "-" but you can still set
    your own.</p>`);
  var root_14 = from_html(`<div class="ex-block svelte-1up3wz2"><!></div>`);
  var root_24 = from_html(`<label class="pb-check"><input type="checkbox"/> <span class="pb-box"></span> <span class="pb-check-text">Prefer direct exchange data over proxy exchange</span></label> <label class="pb-check"><input type="checkbox"/> <span class="pb-box"></span> <span class="pb-check-text">Use ratios based on traded volume</span></label> <div class="ex-selectors svelte-1up3wz2"><div class="ex-field svelte-1up3wz2"><label class="pb-check-text" for="ex-game">Game</label> <!></div> <div class="ex-field svelte-1up3wz2"><label class="pb-check-text" for="ex-league">League</label> <!></div> <div class="ex-field svelte-1up3wz2"><label class="pb-check-text" for="ex-currency">Currency</label> <!></div></div> <!> <div class="ex-list svelte-1up3wz2"></div>`, 1);
  var $$css4 = {
    hash: "svelte-1up3wz2",
    code: ".ex-selectors.svelte-1up3wz2 {display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;margin:12px 0;}.ex-field.svelte-1up3wz2 {display:flex;align-items:center;gap:8px;}.ex-list.svelte-1up3wz2 {display:flex;flex-direction:column;border-top:1px solid rgba(255, 255, 255, 0.12);}.ex-block.svelte-1up3wz2 {padding:6px 0;border:none;background:none;border-bottom:1px solid rgba(255, 255, 255, 0.12);}.ex-empty.svelte-1up3wz2 {opacity:0.6;font-size:12px;margin:0 0 10px;}.ex-block.svelte-1up3wz2:last-child {border-bottom:none;}"
  };
  function ExchangeTab($$anchor, $$props) {
    push($$props, true);
    append_styles2($$anchor, $$css4);
    const $leaguesAll = () => store_get(leaguesAll, "$leaguesAll", $$stores);
    const $staticsPoe2 = () => store_get(staticsPoe2, "$staticsPoe2", $$stores);
    const $staticsPoe = () => store_get(staticsPoe, "$staticsPoe", $$stores);
    const $rawPrices = () => store_get(rawPrices, "$rawPrices", $$stores);
    const $userRatios = () => store_get(userRatios, "$userRatios", $$stores);
    const $tadedExchangeRatios = () => store_get(tadedExchangeRatios, "$tadedExchangeRatios", $$stores);
    const $preferDirectExchange = () => store_get(preferDirectExchange, "$preferDirectExchange", $$stores);
    const [$$stores, $$cleanup] = setup_stores();
    const REALMS = [
      { id: "pc", label: "Path of Exile" },
      { id: "xbox", label: "PoE (xbox)" },
      { id: "sony", label: "PoE (sony)" },
      { id: "poe2", label: "Path of Exile 2" }
    ];
    let realm = state(proxy(Lens.marketPath().realm));
    user_effect(() => {
      void Lens.openRealm(get(realm));
    });
    let leagueSel = state(proxy(Lens.marketPath().league));
    let currencySel = state(proxy(Lens.catalog.game ? Lens.cfg?.target2 || "chaos" : Lens.cfg?.target || "chaos"));
    let now = state(proxy(Date.now()));
    onMount(() => {
      const t = setInterval(() => set(now, Date.now(), true), 3e4);
      return () => clearInterval(t);
    });
    const leagues = user_derived(() => ($leaguesAll() || []).filter((l) => l.realm === get(realm)));
    const statics = user_derived(() => get(realm) === "poe2" ? $staticsPoe2() : $staticsPoe());
    const leagueIds = user_derived(() => {
      const ids = getValidLeagues(get(leagues), get(realm)).map((l) => l.id);
      const extra = Object.keys($rawPrices()[get(realm)] ?? {}).filter((id) => !ids.includes(id));
      return [...ids, ...extra];
    });
    const league = user_derived(() => get(leagueIds).includes(get(leagueSel)) ? get(leagueSel) : get(leagueIds)[0] ?? "");
    const currencies = user_derived(() => get(realm) === "poe2" ? [...POE2_TARGETS] : [...POE1_TARGETS]);
    const currency = user_derived(() => get(currencies).includes(get(currencySel)) ? get(currencySel) : get(currencies).includes("chaos") ? "chaos" : get(currencies)[0]);
    const maps = user_derived(() => get(league) ? $rawPrices()[get(realm)]?.[get(league)] : void 0);
    const userPairs = user_derived(() => get(league) ? $userRatios()[get(realm)]?.[get(league)] : void 0);
    function findStatic(id) {
      for (const cat of get(statics) ?? []) {
        const hit = cat.entries?.find((e) => e.id === id);
        if (hit) return hit;
      }
      return {
        id,
        text: Lens.catalog.names[id] || id,
        image: Lens.catalog.cdn[id]
      };
    }
    const nameOf = (id) => findStatic(id)?.text ?? id;
    function normalize(l, r) {
      return l <= r ? { l: 1, r: r / l } : { l: l / r, r: 1 };
    }
    function formatAge(ts, nowMs) {
      if (!ts) return "";
      const ms = ts < 1e12 ? ts * 1e3 : ts;
      const m = Math.floor(Math.max(0, nowMs - ms) / 6e4);
      if (m < 120) return "";
      const h = Math.floor(m / 60);
      if (h < 48) return `${h}h ago`;
      return `${Math.floor(h / 24)}d ago`;
    }
    const blocks = user_derived(() => {
      if (!get(currency)) return [];
      const traded = $tadedExchangeRatios();
      const preferDirect = $preferDirectExchange();
      const out = [];
      for (const other of get(currencies)) {
        if (other === get(currency)) continue;
        const { key: key2 } = ratioModeFor(get(currency), other, traded);
        const hasD = !!get(maps)?.direct[key2];
        const hasP = !!get(maps)?.proxy[key2];
        const source2 = hasD && hasP ? preferDirect ? "direct" : "proxy" : hasP ? "proxy" : "direct";
        const dirs = traded ? ["both"] : ["fwd", "back"];
        const via = source2 === "proxy" ? get(maps)?.proxy[key2]?.via : void 0;
        const viaEntry = via ? findStatic(via) : void 0;
        const rows = dirs.map((dir) => {
          const [from, to] = dir === "back" ? [other, get(currency)] : [get(currency), other];
          const r = getSourceRowMultiplier(get(maps), get(userPairs), source2, from, to, traded);
          let left = null;
          let right = null;
          if (r.mult !== null && r.mult > 0) {
            const n = dir === "back" ? normalize(r.mult, 1) : normalize(1, r.mult);
            left = n.l;
            right = n.r;
          }
          return {
            id: `${other}|${source2}|${dir}`,
            source: source2,
            dir,
            arrow: dir === "both" ? "\u2194" : dir === "fwd" ? "\u2192" : "\u2190",
            from,
            to,
            left,
            right,
            custom: r.custom,
            age: r.entry ? formatAge(r.entry.timestamp ?? get(maps)?.timestamp, get(now)) : "",
            viaIcon: viaEntry?.image,
            viaName: viaEntry?.text ?? via
          };
        });
        out.push({ id: other, other, rows });
      }
      return out;
    });
    function findRow(b, rowId) {
      return b.rows.find((r) => r.id === rowId);
    }
    function commit(b, rowId, l, r) {
      const row = findRow(b, rowId);
      if (!row || !get(league)) return;
      const traded = $tadedExchangeRatios();
      if (l === null || r === null) {
        clearUserMultiplier(get(realm), get(league), row.from, row.to, traded);
        return;
      }
      const mult = row.dir === "back" ? l / r : r / l;
      setUserMultiplier(get(realm), get(league), row.from, row.to, mult, traded);
    }
    function changeLifetime(b, rowId, id) {
      const row = findRow(b, rowId);
      if (!row || !get(league)) return;
      setUserLifetime(get(realm), get(league), row.from, row.to, $tadedExchangeRatios(), id);
    }
    const selectedEntry = user_derived(() => get(currency) ? findStatic(get(currency)) : void 0);
    const realmOptions = user_derived(() => REALMS.map((r) => ({ id: r.id, name: r.label })));
    const leagueOptions = user_derived(() => get(leagueIds).map((id) => ({ id, name: id })));
    const currencyOptions = user_derived(() => get(currencies).map((c) => ({ id: c, name: nameOf(c), image: findStatic(c)?.image })));
    var fragment = root_24();
    var label = first_child(fragment);
    var input = child(label);
    remove_input_defaults(input);
    next(4);
    reset(label);
    var label_1 = sibling(label, 2);
    var input_1 = child(label_1);
    remove_input_defaults(input_1);
    next(4);
    reset(label_1);
    var div = sibling(label_1, 2);
    var div_1 = child(div);
    var node = sibling(child(div_1), 2);
    ComboSelect(node, {
      id: "ex-game",
      get options() {
        return get(realmOptions);
      },
      get value() {
        return get(realm);
      },
      minWidth: 150,
      onSelect: (r) => set(realm, r, true)
    });
    reset(div_1);
    var div_2 = sibling(div_1, 2);
    var node_1 = sibling(child(div_2), 2);
    {
      let $0 = user_derived(() => get(leagueIds).length === 0);
      ComboSelect(node_1, {
        id: "ex-league",
        get options() {
          return get(leagueOptions);
        },
        get value() {
          return get(league);
        },
        get disabled() {
          return get($0);
        },
        minWidth: 150,
        onSelect: (l) => set(leagueSel, l, true)
      });
    }
    reset(div_2);
    var div_3 = sibling(div_2, 2);
    var node_2 = sibling(child(div_3), 2);
    ComboSelect(node_2, {
      id: "ex-currency",
      get options() {
        return get(currencyOptions);
      },
      get value() {
        return get(currency);
      },
      minWidth: 160,
      onSelect: (c) => set(currencySel, c, true)
    });
    reset(div_3);
    reset(div);
    var node_3 = sibling(div, 2);
    {
      var consequent = ($$anchor2) => {
        var p = root4();
        append($$anchor2, p);
      };
      if_block(node_3, ($$render) => {
        if (!get(maps)) $$render(consequent);
      });
    }
    var div_4 = sibling(node_3, 2);
    each(div_4, 21, () => get(blocks), (b) => b.id, ($$anchor2, b) => {
      const otherEntry = user_derived(() => findStatic(get(b).other));
      var div_5 = root_14();
      var node_4 = child(div_5);
      {
        let $0 = user_derived(() => get(selectedEntry)?.image);
        let $1 = user_derived(() => get(selectedEntry)?.text ?? get(currency));
        let $2 = user_derived(() => get(otherEntry)?.image);
        let $3 = user_derived(() => get(otherEntry)?.text ?? get(b).other);
        ExchangeRow(node_4, {
          get leftIcon() {
            return get($0);
          },
          get leftName() {
            return get($1);
          },
          get rightIcon() {
            return get($2);
          },
          get rightName() {
            return get($3);
          },
          get rows() {
            return get(b).rows;
          },
          onCommit: (id, l, r) => commit(get(b), id, l, r),
          onLifetime: (id, lt) => changeLifetime(get(b), id, lt)
        });
      }
      reset(div_5);
      append($$anchor2, div_5);
    });
    reset(div_4);
    bind_checked(input, $preferDirectExchange, ($$value) => store_set(preferDirectExchange, $$value));
    bind_checked(input_1, $tadedExchangeRatios, ($$value) => store_set(tadedExchangeRatios, $$value));
    append($$anchor, fragment);
    pop();
    $$cleanup();
  }

  // lib/settings/color/treeState.svelte.ts
  var treeUi = proxy({ view: "custom", focusId: null });

  // lib/settings/color/Check.svelte
  var root5 = from_html(`<span class="pb-check-text"> </span>`);
  var root_15 = from_html(`<label><input type="checkbox"/> <span class="pb-box"></span> <!></label>`);
  function Check($$anchor, $$props) {
    push($$props, true);
    let disabled = prop($$props, "disabled", 3, false), title = prop($$props, "title", 3, ""), label = prop($$props, "label", 3, "");
    var label_1 = root_15();
    let classes;
    var input = child(label_1);
    remove_input_defaults(input);
    var node = sibling(input, 4);
    {
      var consequent = ($$anchor2) => {
        var span = root5();
        var text2 = only_child(span, true);
        template_effect(() => set_text(text2, label()));
        append($$anchor2, span);
      };
      if_block(node, ($$render) => {
        if (label()) $$render(consequent);
      });
    }
    reset(label_1);
    template_effect(() => {
      classes = set_class(label_1, 1, "pb-check", null, classes, { "is-disabled": disabled() });
      set_attribute2(label_1, "title", title());
      set_checked(input, $$props.checked);
      set_property(input, "disabled", disabled());
    });
    delegated("click", label_1, (e) => e.stopPropagation());
    delegated("change", input, () => $$props.onchange());
    append($$anchor, label_1);
    pop();
  }
  delegate(["click", "change"]);

  // lib/settings/color/KeywordEditor.svelte
  var root6 = from_html(`<span class="pb-chip"> <button type="button" class="pb-chip-x">\u2715</button></span>`);
  var root_16 = from_html(`<div class="kw-list"></div>`);
  var root_25 = from_html(`<input class="kw-input" placeholder="+ Add keyword (Enter to add, commas add several)" autocomplete="off"/> <!>`, 1);
  function KeywordEditor($$anchor, $$props) {
    push($$props, true);
    let draft = state("");
    function commit() {
      const parts = get(draft).split(",").map(normKw).filter(Boolean);
      set(draft, "");
      if (!parts.length) return;
      const next2 = [...$$props.keywords];
      for (const p of parts) if (!next2.includes(p)) next2.push(p);
      $$props.onchange(next2);
    }
    function onkeydown(e) {
      if (e.key === "Enter" || e.key === ",") {
        e.preventDefault();
        e.stopPropagation();
        commit();
      }
    }
    var fragment = root_25();
    var input = first_child(fragment);
    remove_input_defaults(input);
    var node = sibling(input, 2);
    {
      var consequent = ($$anchor2) => {
        var div = root_16();
        each(div, 20, () => $$props.keywords, (kw) => kw, ($$anchor3, kw) => {
          var span = root6();
          var text2 = child(span);
          var button = sibling(text2);
          reset(span);
          template_effect(() => {
            set_text(text2, `${kw ?? ""} `);
            set_attribute2(button, "aria-label", `Remove ${kw ?? ""}`);
          });
          delegated("click", button, () => $$props.onchange($$props.keywords.filter((k) => k !== kw)));
          append($$anchor3, span);
        });
        reset(div);
        template_effect(() => set_style(div, `--c:${$$props.color ?? ""}`));
        append($$anchor2, div);
      };
      if_block(node, ($$render) => {
        if ($$props.keywords.length) $$render(consequent);
      });
    }
    delegated("keydown", input, onkeydown);
    event("blur", input, commit);
    bind_value(input, () => get(draft), ($$value) => set(draft, $$value));
    append($$anchor, fragment);
    pop();
  }
  delegate(["keydown", "click"]);

  // lib/settings/color/AddRow.svelte
  var root7 = from_html(`<div class="add-row"><button type="button" class="add-btn">+ Rule</button> <button type="button" class="add-btn">+ Group</button></div>`);
  function AddRow($$anchor, $$props) {
    push($$props, true);
    var div = root7();
    var button = child(div);
    var button_1 = sibling(button, 2);
    reset(div);
    delegated("click", button, () => $$props.onadd("rule"));
    delegated("click", button_1, () => $$props.onadd("group"));
    append($$anchor, div);
    pop();
  }
  delegate(["click"]);

  // lib/settings/color/CustomNode.svelte
  var root8 = from_html(`<input/>`);
  var root_17 = from_html(`<span class="tn-gname" title="Double-click to rename"> </span>`);
  var root_26 = from_html(`<div class="tn-gbody"><!> <!></div>`);
  var root_34 = from_html(`<div><div role="button" tabindex="0"><span class="tn-chev"> </span> <!> <span class="tn-actions"><button type="button" class="pb-icon" title="Move up">\u25B2</button> <button type="button" class="pb-icon" title="Move down">\u25BC</button> <button type="button" class="pb-icon danger" title="Delete group (Ctrl+Z to undo)">\u2715</button></span></div> <!></div>`);
  var root_43 = from_html(`<span class="tn-rname" title="Double-click to rename"> </span>`);
  var root_5 = from_html(`<div class="tn-rbody"><!></div>`);
  var root_6 = from_html(`<div><div role="button" tabindex="0"><span class="tn-chev"> </span>  <span class="tn-swatch" title="Click to change color"><input type="color"/></span> <!> <span class="tn-actions"><button type="button" class="pb-icon" title="Move up">\u25B2</button> <button type="button" class="pb-icon" title="Move down">\u25BC</button> <button type="button" class="pb-icon danger" title="Delete rule (Ctrl+Z to undo)">\u2715</button></span></div> <!></div>`);
  function CustomNode_1($$anchor, $$props) {
    push($$props, true);
    const $disabledIdsStore = () => store_get(disabledIdsStore, "$disabledIdsStore", $$stores);
    const [$$stores, $$cleanup] = setup_stores();
    const nameField = ($$anchor2, cls = noop) => {
      var input = root8();
      remove_input_defaults(input);
      action(input, ($$node) => focusSelect?.($$node));
      template_effect(() => {
        set_class(input, 1, `st-input ${cls() ?? ""}`);
        set_value(input, $$props.node.name);
      });
      delegated("click", input, (e) => e.stopPropagation());
      event("blur", input, commitName);
      delegated("keydown", input, nameKeys);
      append($$anchor2, input);
    };
    const on2 = user_derived(() => !$disabledIdsStore().includes($$props.node.id));
    let renaming = state(false);
    user_effect(() => {
      if (treeUi.focusId === $$props.node.id) {
        set(renaming, true);
        treeUi.focusId = null;
      }
    });
    function focusSelect(el) {
      el.focus();
      el.select();
    }
    function patch(p, coalesce) {
      mutateCustom(
        (d) => {
          const hit = findNode(d, $$props.node.id);
          if (hit) Object.assign(hit.list[hit.index], p);
        },
        coalesce
      );
    }
    function setKeywords(next2) {
      const prev = $$props.node.keywords;
      const added = next2.find((k) => !prev.includes(k));
      patch(added && $$props.node.name === DEFAULT_RULE_NAME ? { keywords: next2, name: added } : { keywords: next2 });
    }
    function addChild(kind) {
      const child2 = kind === "rule" ? createRule() : createGroup();
      mutateCustom((d) => {
        const hit = findNode(d, $$props.node.id);
        const t = hit?.list[hit.index];
        if (t && isGroup(t)) t.elements.push(child2);
      });
      treeUi.focusId = child2.id;
    }
    const remove = () => mutateCustom((d) => removeNode(d, $$props.node.id));
    const move2 = (dir) => mutateCustom((d) => moveNode(d, $$props.node.id, dir));
    const toggle = () => toggleDefault($$props.node.id);
    function commitName(e) {
      if (!get(renaming)) return;
      const el = e.currentTarget;
      set(renaming, false);
      const name = el.value.trim() || "Untitled";
      if (name !== $$props.node.name) patch({ name });
    }
    function nameKeys(e) {
      e.stopPropagation();
      if (e.key === "Enter") e.currentTarget.blur();
      if (e.key === "Escape") set(renaming, false);
    }
    function headKey(e) {
      if (e.target !== e.currentTarget) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    }
    const stop = (fn) => (e) => {
      e.stopPropagation();
      fn();
    };
    var fragment = comment();
    var node_1 = first_child(fragment);
    {
      var consequent_2 = ($$anchor2) => {
        var div = root_34();
        var div_1 = child(div);
        let classes;
        var span = child(div_1);
        var text2 = only_child(span, true);
        var node_2 = sibling(span, 2);
        {
          var consequent = ($$anchor3) => {
            nameField($$anchor3, () => "tn-gname-input");
          };
          var alternate = ($$anchor3) => {
            var span_1 = root_17();
            var event_handler = user_derived(() => stop(() => set(renaming, true)));
            var text_1 = only_child(span_1, true);
            template_effect(() => set_text(text_1, $$props.node.name));
            delegated("click", span_1, (e) => e.stopPropagation());
            delegated("dblclick", span_1, function(...$$args) {
              get(event_handler)?.apply(this, $$args);
            });
            append($$anchor3, span_1);
          };
          if_block(node_2, ($$render) => {
            if (get(renaming)) $$render(consequent);
            else $$render(alternate, -1);
          });
        }
        var span_2 = sibling(node_2, 2);
        var button = child(span_2);
        var event_handler_1 = user_derived(() => stop(() => move2(-1)));
        var button_1 = sibling(button, 2);
        var event_handler_2 = user_derived(() => stop(() => move2(1)));
        var button_2 = sibling(button_1, 2);
        var event_handler_3 = user_derived(() => stop(remove));
        reset(span_2);
        reset(div_1);
        var node_3 = sibling(div_1, 2);
        {
          var consequent_1 = ($$anchor3) => {
            var div_2 = root_26();
            var node_4 = child(div_2);
            each(node_4, 17, () => $$props.node.elements, (child2) => child2.id, ($$anchor4, child2) => {
              CustomNode_1($$anchor4, {
                get node() {
                  return get(child2);
                }
              });
            });
            var node_5 = sibling(node_4, 2);
            AddRow(node_5, { onadd: addChild });
            reset(div_2);
            append($$anchor3, div_2);
          };
          if_block(node_3, ($$render) => {
            if (get(on2)) $$render(consequent_1);
          });
        }
        reset(div);
        template_effect(() => {
          classes = set_class(div_1, 1, "tn-ghead", null, classes, { "tn-off": !get(on2) });
          set_text(text2, get(on2) ? "\u25BE" : "\u25B8");
        });
        delegated("click", div_1, toggle);
        delegated("keydown", div_1, headKey);
        delegated("click", button, function(...$$args) {
          get(event_handler_1)?.apply(this, $$args);
        });
        delegated("click", button_1, function(...$$args) {
          get(event_handler_2)?.apply(this, $$args);
        });
        delegated("click", button_2, function(...$$args) {
          get(event_handler_3)?.apply(this, $$args);
        });
        append($$anchor2, div);
      };
      var d_1 = user_derived(() => isGroup($$props.node));
      var alternate_2 = ($$anchor2) => {
        var div_3 = root_6();
        let classes_1;
        var div_4 = child(div_3);
        let classes_2;
        var span_3 = child(div_4);
        var text_2 = only_child(span_3, true);
        var span_4 = sibling(span_3, 2);
        var input_1 = child(span_4);
        remove_input_defaults(input_1);
        reset(span_4);
        var node_6 = sibling(span_4, 2);
        {
          var consequent_3 = ($$anchor3) => {
            nameField($$anchor3, () => "tn-rname-input");
          };
          var alternate_1 = ($$anchor3) => {
            var span_5 = root_43();
            var event_handler_4 = user_derived(() => stop(() => set(renaming, true)));
            var text_3 = only_child(span_5, true);
            template_effect(() => {
              set_style(span_5, `color:${$$props.node.color ?? ""}`);
              set_text(text_3, $$props.node.name);
            });
            delegated("click", span_5, (e) => e.stopPropagation());
            delegated("dblclick", span_5, function(...$$args) {
              get(event_handler_4)?.apply(this, $$args);
            });
            append($$anchor3, span_5);
          };
          if_block(node_6, ($$render) => {
            if (get(renaming)) $$render(consequent_3);
            else $$render(alternate_1, -1);
          });
        }
        var span_6 = sibling(node_6, 2);
        var button_3 = child(span_6);
        var event_handler_5 = user_derived(() => stop(() => move2(-1)));
        var button_4 = sibling(button_3, 2);
        var event_handler_6 = user_derived(() => stop(() => move2(1)));
        var button_5 = sibling(button_4, 2);
        var event_handler_7 = user_derived(() => stop(remove));
        reset(span_6);
        reset(div_4);
        var node_7 = sibling(div_4, 2);
        {
          var consequent_4 = ($$anchor3) => {
            var div_5 = root_5();
            var node_8 = child(div_5);
            KeywordEditor(node_8, {
              get keywords() {
                return $$props.node.keywords;
              },
              get color() {
                return $$props.node.color;
              },
              onchange: setKeywords
            });
            reset(div_5);
            append($$anchor3, div_5);
          };
          if_block(node_7, ($$render) => {
            if (get(on2)) $$render(consequent_4);
          });
        }
        reset(div_3);
        template_effect(() => {
          classes_1 = set_class(div_3, 1, "tn-rule", null, classes_1, { open: get(on2) });
          classes_2 = set_class(div_4, 1, "tn-rhead", null, classes_2, { "tn-off": !get(on2) });
          set_text(text_2, get(on2) ? "\u25BE" : "\u25B8");
          set_style(span_4, `background:${$$props.node.color ?? ""}`);
          set_value(input_1, $$props.node.color);
        });
        delegated("click", div_4, toggle);
        delegated("keydown", div_4, headKey);
        delegated("click", span_4, (e) => e.stopPropagation());
        delegated("input", input_1, (e) => patch({ color: e.currentTarget.value }, `color:${$$props.node.id}`));
        delegated("click", button_3, function(...$$args) {
          get(event_handler_5)?.apply(this, $$args);
        });
        delegated("click", button_4, function(...$$args) {
          get(event_handler_6)?.apply(this, $$args);
        });
        delegated("click", button_5, function(...$$args) {
          get(event_handler_7)?.apply(this, $$args);
        });
        append($$anchor2, div_3);
      };
      if_block(node_1, ($$render) => {
        if (get(d_1)) $$render(consequent_2);
        else $$render(alternate_2, -1);
      });
    }
    append($$anchor, fragment);
    pop();
    $$cleanup();
  }
  delegate(["click", "keydown", "dblclick", "input"]);

  // lib/settings/color/CustomRules.svelte
  var root9 = from_html(`<div class="tn-list"><!> <!></div>`);
  function CustomRules($$anchor, $$props) {
    push($$props, true);
    function add(kind) {
      const n = kind === "rule" ? createRule() : createGroup();
      mutateCustom((d) => d.push(n));
      treeUi.focusId = n.id;
    }
    var div = root9();
    var node_1 = child(div);
    each(node_1, 17, () => $$props.nodes, (node) => node.id, ($$anchor2, node) => {
      CustomNode_1($$anchor2, {
        get node() {
          return get(node);
        }
      });
    });
    var node_2 = sibling(node_1, 2);
    AddRow(node_2, { onadd: add });
    reset(div);
    append($$anchor, div);
    pop();
  }

  // lib/settings/color/DefaultNode.svelte
  var root10 = from_html(`<div class="tn-gbody"></div>`);
  var root_18 = from_html(`<div><div role="button" tabindex="0"><span class="tn-chev"> </span> <span class="tn-gname"> </span></div> <!></div>`);
  var root_27 = from_html(`<button type="button"> </button>`);
  var root_35 = from_html(`<div class="tn-chips"></div>`);
  var root_44 = from_html(`<div><div role="button" tabindex="0"><span class="tn-chev"> </span> <span class="tn-swatch"></span> <span class="tn-rname"> </span> <span class="tn-actions"><button type="button" class="st-btn small hover-only pb-icon" style="color:#fff" title="Make an editable copy in Custom">Copy to custom</button></span></div> <!></div>`);
  function DefaultNode_1($$anchor, $$props) {
    push($$props, true);
    const $disabledIdsStore = () => store_get(disabledIdsStore, "$disabledIdsStore", $$stores);
    const [$$stores, $$cleanup] = setup_stores();
    const disabled = user_derived(() => new Set($disabledIdsStore()));
    const on2 = user_derived(() => !get(disabled).has($$props.node.id));
    function copy(e) {
      e.stopPropagation();
      if (isGroup($$props.node)) return;
      const id = copyRuleToCustom({
        ...$$props.node,
        keywords: $$props.node.keywords.filter((k) => !get(disabled).has(keywordKey($$props.node.id, k)))
      });
      treeUi.view = "custom";
      treeUi.focusId = id;
    }
    function headKey(e) {
      if (e.target !== e.currentTarget) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleDefault($$props.node.id);
      }
    }
    var fragment = comment();
    var node_1 = first_child(fragment);
    {
      var consequent_1 = ($$anchor2) => {
        var div = root_18();
        var div_1 = child(div);
        let classes;
        var span = child(div_1);
        var text2 = only_child(span, true);
        var span_1 = sibling(span, 2);
        var text_1 = only_child(span_1, true);
        reset(div_1);
        var node_2 = sibling(div_1, 2);
        {
          var consequent = ($$anchor3) => {
            var div_2 = root10();
            each(div_2, 21, () => $$props.node.elements, (child2) => child2.id, ($$anchor4, child2) => {
              DefaultNode_1($$anchor4, {
                get node() {
                  return get(child2);
                }
              });
            });
            reset(div_2);
            append($$anchor3, div_2);
          };
          if_block(node_2, ($$render) => {
            if (get(on2)) $$render(consequent);
          });
        }
        reset(div);
        template_effect(() => {
          classes = set_class(div_1, 1, "tn-ghead", null, classes, { "tn-off": !get(on2) });
          set_attribute2(div_1, "title", get(on2) ? "Click to disable this group" : "Click to enable this group");
          set_text(text2, get(on2) ? "\u25BE" : "\u25B8");
          set_text(text_1, $$props.node.name);
        });
        delegated("click", div_1, () => toggleDefault($$props.node.id));
        delegated("keydown", div_1, headKey);
        append($$anchor2, div);
      };
      var d = user_derived(() => isGroup($$props.node));
      var alternate = ($$anchor2) => {
        var div_3 = root_44();
        let classes_1;
        var div_4 = child(div_3);
        let classes_2;
        var span_2 = child(div_4);
        var text_2 = only_child(span_2, true);
        var span_3 = sibling(span_2, 2);
        var span_4 = sibling(span_3, 2);
        var text_3 = only_child(span_4, true);
        var span_5 = sibling(span_4, 2);
        var button = only_child(span_5);
        reset(div_4);
        var node_3 = sibling(div_4, 2);
        {
          var consequent_2 = ($$anchor3) => {
            var div_5 = root_35();
            each(div_5, 20, () => $$props.node.keywords, (kw) => kw, ($$anchor4, kw) => {
              const key2 = user_derived(() => keywordKey($$props.node.id, kw));
              var button_1 = root_27();
              let classes_3;
              var text_4 = only_child(button_1, true);
              template_effect(
                ($0, $1) => {
                  classes_3 = set_class(button_1, 1, "pb-chip", null, classes_3, { off: $0 });
                  set_attribute2(button_1, "title", $1);
                  set_text(text_4, kw);
                },
                [
                  () => get(disabled).has(get(key2)),
                  () => get(disabled).has(get(key2)) ? `Enable \u201C${kw}\u201D` : `Disable \u201C${kw}\u201D`
                ]
              );
              delegated("click", button_1, () => toggleDefault(get(key2)));
              append($$anchor4, button_1);
            });
            reset(div_5);
            append($$anchor3, div_5);
          };
          if_block(node_3, ($$render) => {
            if (get(on2)) $$render(consequent_2);
          });
        }
        reset(div_3);
        template_effect(() => {
          classes_1 = set_class(div_3, 1, "tn-rule", null, classes_1, { open: get(on2) });
          set_style(div_3, `--c:${$$props.node.color ?? ""}`);
          classes_2 = set_class(div_4, 1, "tn-rhead", null, classes_2, { "tn-off": !get(on2) });
          set_attribute2(div_4, "title", get(on2) ? "Click to disable this rule" : "Click to enable this rule");
          set_text(text_2, get(on2) ? "\u25BE" : "\u25B8");
          set_style(span_3, `background:${$$props.node.color ?? ""}`);
          set_style(span_4, `color:${$$props.node.color ?? ""}`);
          set_text(text_3, $$props.node.name);
        });
        delegated("click", div_4, () => toggleDefault($$props.node.id));
        delegated("keydown", div_4, headKey);
        delegated("click", button, copy);
        append($$anchor2, div_3);
      };
      if_block(node_1, ($$render) => {
        if (get(d)) $$render(consequent_1);
        else $$render(alternate, -1);
      });
    }
    append($$anchor, fragment);
    pop();
    $$cleanup();
  }
  delegate(["click", "keydown"]);

  // lib/settings/color/DefaultRules.svelte
  var root11 = from_html(`<div class="tn-list"></div>`);
  function DefaultRules($$anchor, $$props) {
    var div = root11();
    each(div, 21, () => $$props.nodes, (node) => node.id, ($$anchor2, node) => {
      DefaultNode_1($$anchor2, {
        get node() {
          return get(node);
        }
      });
    });
    reset(div);
    append($$anchor, div);
  }

  // lib/settings/ColorCodingTab.svelte
  var root_19 = from_html(`<div class="st-error" style="margin-top:8px"> </div>`);
  var root_28 = from_html(`<div class="cc-tab"><div class="cc-head"><!> <div class="st-seg"><button type="button">Custom</button> <button type="button">Default</button></div></div> <!> <div><!></div></div>`);
  function ColorCodingTab($$anchor, $$props) {
    push($$props, true);
    const $statColorCodingEnabled = () => store_get(statColorCodingEnabled, "$statColorCodingEnabled", $$stores);
    const $colorSaveError = () => store_get(colorSaveError, "$colorSaveError", $$stores);
    const $customNodesStore = () => store_get(customNodesStore, "$customNodesStore", $$stores);
    const $defaultNodesStore = () => store_get(defaultNodesStore, "$defaultNodesStore", $$stores);
    const [$$stores, $$cleanup] = setup_stores();
    onMount(() => {
      const root17 = Lens.settingsRoot;
      root17.addEventListener("keydown", onKey);
      return () => root17.removeEventListener("keydown", onKey);
    });
    onMount(() => {
      loadStatColorConfigsFromDisk();
    });
    onDestroy(() => {
      void flushCustomSave();
    });
    async function onToggle() {
      const enabled = !$statColorCodingEnabled();
      try {
        await setStatColorCodingEnabled(enabled);
        $$props.onStatus(`Color coding ${enabled ? "enabled" : "disabled"}`);
      } catch (err) {
        console.error(err);
        $$props.onStatus("Failed to save color coding setting");
      }
    }
    function onKey(e) {
      if (treeUi.view !== "custom") return;
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "z") {
        if (e.target?.closest?.("input, textarea")) return;
        e.preventDefault();
        if (undoCustom()) $$props.onStatus("Undone");
      }
    }
    var div = root_28();
    var div_1 = child(div);
    var node = child(div_1);
    Check(node, {
      get checked() {
        return $statColorCodingEnabled();
      },
      label: "Color-code stat filters and item properties",
      onchange: onToggle
    });
    var div_2 = sibling(node, 2);
    var button = child(div_2);
    let classes;
    var button_1 = sibling(button, 2);
    let classes_1;
    reset(div_2);
    reset(div_1);
    var node_1 = sibling(div_1, 2);
    {
      var consequent = ($$anchor2) => {
        var div_3 = root_19();
        var text2 = only_child(div_3, true);
        template_effect(() => set_text(text2, $colorSaveError()));
        append($$anchor2, div_3);
      };
      if_block(node_1, ($$render) => {
        if ($colorSaveError()) $$render(consequent);
      });
    }
    var div_4 = sibling(node_1, 2);
    let classes_2;
    var node_2 = child(div_4);
    {
      var consequent_1 = ($$anchor2) => {
        CustomRules($$anchor2, {
          get nodes() {
            return $customNodesStore();
          }
        });
      };
      var alternate = ($$anchor2) => {
        DefaultRules($$anchor2, {
          get nodes() {
            return $defaultNodesStore();
          }
        });
      };
      if_block(node_2, ($$render) => {
        if (treeUi.view === "custom") $$render(consequent_1);
        else $$render(alternate, -1);
      });
    }
    reset(div_4);
    reset(div);
    template_effect(() => {
      classes = set_class(button, 1, "", null, classes, { active: treeUi.view === "custom" });
      classes_1 = set_class(button_1, 1, "", null, classes_1, { active: treeUi.view === "default" });
      classes_2 = set_class(div_4, 1, "cc-scroll", null, classes_2, { dim: !$statColorCodingEnabled() });
    });
    delegated("click", button, () => treeUi.view = "custom");
    delegated("click", button_1, () => treeUi.view = "default");
    append($$anchor, div);
    pop();
    $$cleanup();
  }
  delegate(["click"]);

  // lib/trade/statGroupPresets.ts
  var statGroupPresetsStore = writable([]);
  var statGroupPresetsError = writable(null);
  var instanceId2 = crypto.randomUUID();
  var loaded = false;
  var listening = false;
  async function listenOnce() {
    if (listening || typeof window === "undefined") return;
    listening = true;
    try {
      await listen("stat-group-presets-updated", (e) => {
        if (e.payload?.source !== instanceId2) void loadStatGroupPresets();
      });
    } catch {
    }
  }
  async function loadStatGroupPresets() {
    await listenOnce();
    try {
      const list = await invoke("get_stat_group_presets");
      statGroupPresetsStore.set(list ?? []);
      statGroupPresetsError.set(null);
      loaded = true;
    } catch (err) {
      console.error("Failed to load stat group presets:", err);
      statGroupPresetsError.set(`Failed to load stat group presets: ${err}`);
    }
  }
  async function ensureStatGroupPresets() {
    if (!loaded) await loadStatGroupPresets();
  }
  var saveTimer2;
  async function persist() {
    try {
      await invoke("save_stat_group_presets", {
        presets: get2(statGroupPresetsStore)
      });
      statGroupPresetsError.set(null);
      await emit("stat-group-presets-updated", { source: instanceId2 }).catch(
        () => {
        }
      );
    } catch (err) {
      statGroupPresetsError.set(`Failed to save stat group presets: ${err}`);
    }
  }
  function updatePresets(fn) {
    const draft = structuredClone(get2(statGroupPresetsStore));
    fn(draft);
    statGroupPresetsStore.set(draft);
    clearTimeout(saveTimer2);
    saveTimer2 = setTimeout(() => {
      saveTimer2 = void 0;
      void persist();
    }, 250);
  }
  async function flushStatGroupPresets() {
    if (saveTimer2 === void 0) return;
    clearTimeout(saveTimer2);
    saveTimer2 = void 0;
    await persist();
  }
  var createPreset = () => ({
    id: crypto.randomUUID(),
    name: "New preset",
    game: "any",
    groups: [{ id: `stat_group_${Date.now()}`, type: "and", filters: [] }]
  });

  // ../../node_modules/svelte/src/internal/flags/legacy.js
  enable_legacy_mode_flag();

  // lib/trade/components/drawer/StatColorText.svelte
  var root12 = from_html(`<span> </span>`);
  var root_110 = from_html(`<span></span>`);
  function StatColorText($$anchor, $$props) {
    push($$props, false);
    const $statColorCodingEnabled = () => store_get(statColorCodingEnabled, "$statColorCodingEnabled", $$stores);
    const $statColorMatcher = () => store_get(statColorMatcher, "$statColorMatcher", $$stores);
    const [$$stores, $$cleanup] = setup_stores();
    const segments = mutable_source();
    let text2 = prop($$props, "text", 8, "");
    let className = prop($$props, "className", 8, "");
    legacy_pre_effect(
      () => ($statColorCodingEnabled(), colorize, deep_read_state(text2()), $statColorMatcher()),
      () => {
        set(segments, $statColorCodingEnabled() ? colorize(text2(), $statColorMatcher()) : []);
      }
    );
    legacy_pre_effect_reset();
    init();
    var fragment = comment();
    var node = first_child(fragment);
    {
      var consequent = ($$anchor2) => {
        var span = root12();
        var text_1 = only_child(span, true);
        template_effect(() => {
          set_class(span, 1, clsx(className()));
          set_text(text_1, text2());
        });
        append($$anchor2, span);
      };
      var alternate_1 = ($$anchor2) => {
        var span_1 = root_110();
        each(span_1, 5, () => get(segments), index, ($$anchor3, seg) => {
          var fragment_1 = comment();
          var node_1 = first_child(fragment_1);
          {
            var consequent_1 = ($$anchor4) => {
              var span_2 = root12();
              var text_2 = only_child(span_2, true);
              template_effect(() => {
                set_style(span_2, `color: ${(get(seg), untrack(() => get(seg).color)) ?? ""} !important;`);
                set_text(text_2, (get(seg), untrack(() => get(seg).text)));
              });
              append($$anchor4, span_2);
            };
            var alternate = ($$anchor4) => {
              var text_3 = text();
              template_effect(() => set_text(text_3, (get(seg), untrack(() => get(seg).text))));
              append($$anchor4, text_3);
            };
            if_block(node_1, ($$render) => {
              if (get(seg), untrack(() => get(seg).color)) $$render(consequent_1);
              else $$render(alternate, -1);
            });
          }
          append($$anchor3, fragment_1);
        });
        reset(span_1);
        template_effect(() => set_class(span_1, 1, clsx(className())));
        append($$anchor2, span_1);
      };
      if_block(node, ($$render) => {
        if (!$statColorCodingEnabled()) $$render(consequent);
        else $$render(alternate_1, -1);
      });
    }
    append($$anchor, fragment);
    pop();
    $$cleanup();
  }

  // lib/trade/components/drawer/RealmIcon.svelte
  var root13 = from_html(`<img class="realm-icon svelte-iiqwlc"/>`);
  var $$css5 = {
    hash: "svelte-iiqwlc",
    code: ".realm-icon.svelte-iiqwlc {width:14px;height:14px;object-fit:contain;flex-shrink:0;}"
  };
  function RealmIcon($$anchor, $$props) {
    push($$props, false);
    append_styles2($$anchor, $$css5);
    const realm = mutable_source();
    let realms = prop($$props, "realms", 8, void 0);
    legacy_pre_effect(() => deep_read_state(realms()), () => {
      set(realm, realms() && realms().length === 1 ? realms()[0] : null);
    });
    legacy_pre_effect_reset();
    init();
    var fragment = comment();
    var node = first_child(fragment);
    {
      var consequent = ($$anchor2) => {
        var img = root13();
        template_effect(() => {
          set_attribute2(img, "src", (get(realm), untrack(() => get(realm) === "poe2" ? Lens.gameImages.poe2 : Lens.gameImages.pc)));
          set_attribute2(img, "alt", get(realm));
        });
        append($$anchor2, img);
      };
      if_block(node, ($$render) => {
        if (get(realm), untrack(() => get(realm) && Lens.gameImages[get(realm) === "poe2" ? "poe2" : "pc"])) $$render(consequent);
      });
    }
    append($$anchor, fragment);
    pop();
  }

  // lib/trade/components/drawer/StatRow.svelte
  var root_111 = from_html(`<li><span class="stat-tag svelte-1nvn8t8"> </span> <!> <!></li>`);
  var root_29 = from_html(`<ul class="stat-dropdown svelte-1nvn8t8"></ul>`);
  var root_36 = from_html(`<div class="stat-edit-container svelte-1nvn8t8"><input type="text" class="stat-edit-input svelte-1nvn8t8" placeholder="Search stat..." autocomplete="off"/> <!></div>`);
  var root_45 = from_html(`<div class="stat-info editable svelte-1nvn8t8"><span class="stat-tag svelte-1nvn8t8"> </span> <span class="stat-text svelte-1nvn8t8"><!></span></div>`);
  var root_52 = from_html(`<input type="number" class="weight-input svelte-1nvn8t8" placeholder="Weight"/>`);
  var root_62 = from_html(`<li> </li>`);
  var root_7 = from_html(`<ul class="dropdown stat-opt-dropdown svelte-1nvn8t8"><li>Any</li> <!></ul>`);
  var root_8 = from_html(`<div class="stat-opt-dropdown-wrapper svelte-1nvn8t8"><button type="button" class="stat-opt-trigger svelte-1nvn8t8"><span class="opt-label svelte-1nvn8t8"> </span> <span class="opt-chevron svelte-1nvn8t8">\u25BE</span></button> <!></div>`);
  var root_9 = from_html(`<div class="min-max-controls svelte-1nvn8t8"><input type="number" placeholder="Min" class="svelte-1nvn8t8"/> <input type="number" placeholder="Max" class="svelte-1nvn8t8"/></div>`);
  var root_10 = from_html(`<div><!> <!> <div class="stat-controls svelte-1nvn8t8"><!> <!> <button type="button" class="remove-btn svelte-1nvn8t8">\u2715</button></div></div>`);
  var $$css6 = {
    hash: "svelte-1nvn8t8",
    code: '.stat-row.svelte-1nvn8t8 {display:flex;align-items:center;justify-content:space-between;gap:0.35rem;padding:2px 4px;background:#000000;border:1px solid #555555;border-radius:0px;min-height:24px;box-sizing:border-box;position:relative;}.stat-row.is-disabled.svelte-1nvn8t8 .stat-info:where(.svelte-1nvn8t8),\n  .stat-row.is-disabled.svelte-1nvn8t8 .stat-controls:where(.svelte-1nvn8t8) input:where(.svelte-1nvn8t8),\n  .stat-row.is-disabled.svelte-1nvn8t8 .stat-opt-trigger:where(.svelte-1nvn8t8) {opacity:0.45;}.stat-row.is-editing.svelte-1nvn8t8 {z-index:60;border-color:#ffffff;}.stat-info.svelte-1nvn8t8 {display:flex;align-items:center;gap:0.35rem;flex:1 1 auto;min-width:0;overflow:hidden;}.stat-info.editable.svelte-1nvn8t8 {cursor:pointer;}.stat-info.editable.svelte-1nvn8t8:hover .stat-text:where(.svelte-1nvn8t8) {color:#ffffff;}.stat-edit-container.svelte-1nvn8t8 {position:relative;display:flex;align-items:center;flex:1 1 auto;min-width:0;}.stat-edit-input.svelte-1nvn8t8 {font-family:var(--font-styled);font-size:var(--font-size-sm);line-height:var(--leading-normal);width:100%;flex:1 1 auto;min-width:0;background:transparent;border:none;color:#ffffff;padding:0;margin:0;outline:none;box-sizing:border-box;}.stat-dropdown.svelte-1nvn8t8 {position:absolute;top:calc(100% + 4px);left:-5px;right:0;min-width:260px;max-height:240px;overflow-y:auto;overscroll-behavior:contain;background:#000000;border:1px solid #ffffff;border-radius:0px;list-style:none;padding:1px 0;margin:0;z-index:1000;box-shadow:0 8px 24px rgba(0, 0, 0, 0.85);scrollbar-width:thin;scrollbar-color:#555555 #000000;}.stat-dropdown.svelte-1nvn8t8 li:where(.svelte-1nvn8t8) {font-family:var(--font-styled);font-size:var(--font-size-sm);line-height:var(--leading-normal);padding:1px 4px;cursor:pointer;color:var(--color-tier-neutral);background:#000000;display:flex;align-items:center;gap:0.35rem;white-space:nowrap;overflow:hidden;}.stat-dropdown.svelte-1nvn8t8 li:where(.svelte-1nvn8t8):hover,\n  .stat-dropdown.svelte-1nvn8t8 li.highlighted:where(.svelte-1nvn8t8) {background:#545454;color:#ffffff;}.stat-dropdown.svelte-1nvn8t8 li.selected:where(.svelte-1nvn8t8) {color:#ffffff;}.stat-tag.svelte-1nvn8t8 {font-family:var(--font-styled);font-size:10px;font-weight:400;text-transform:capitalize;padding:0px 3px;border:1px solid;border-radius:0px;background:#000000;white-space:nowrap;flex-shrink:0;}.stat-text.svelte-1nvn8t8 {font-family:var(--font-styled);font-size:var(--font-size-sm);color:#d3d3d3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.stat-controls.svelte-1nvn8t8 {display:flex;align-items:center;gap:0.25rem;flex:0 0 auto;}.weight-input.svelte-1nvn8t8 {font-family:var(--font-styled);font-size:var(--font-size-sm);width:52px;height:22px;background:#000000;border:1px solid var(--color-mod-pseudo);border-radius:0px;color:#ffffff;padding:0 4px;outline:none;text-align:center;box-sizing:border-box;}.weight-input.svelte-1nvn8t8:hover,\n  .weight-input.svelte-1nvn8t8:focus {border-color:#ffffff;}.stat-opt-dropdown-wrapper.svelte-1nvn8t8 {position:relative;}.stat-opt-trigger.svelte-1nvn8t8 {font-family:var(--font-styled);font-size:var(--font-size-sm);line-height:var(--leading-normal);height:22px;background:#000000;border:1px solid var(--color-mod-pseudo);border-radius:0px;color:#ffffff;padding:0 4px;outline:none;max-width:140px;cursor:pointer;display:flex;align-items:center;gap:0.25rem;}.stat-opt-trigger.svelte-1nvn8t8:hover,\n  .stat-opt-trigger.svelte-1nvn8t8:focus {border-color:#ffffff;}.opt-label.svelte-1nvn8t8 {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.opt-chevron.svelte-1nvn8t8 {color:#888888;font-size:9px;}.stat-opt-dropdown.svelte-1nvn8t8 {position:absolute;top:100%;right:0;min-width:140px;max-height:220px;overflow-y:auto;margin:2px 0 0 0;list-style:none;}.min-max-controls.svelte-1nvn8t8 {display:flex;gap:0.2rem;}.min-max-controls.svelte-1nvn8t8 input:where(.svelte-1nvn8t8) {font-family:var(--font-styled);font-size:var(--font-size-sm);width:48px;height:22px;background:#000000;border:1px solid var(--color-mod-pseudo);border-radius:0px;color:#ffffff;padding:0 4px;outline:none;text-align:center;box-sizing:border-box;}.min-max-controls.svelte-1nvn8t8 input:where(.svelte-1nvn8t8):hover,\n  .min-max-controls.svelte-1nvn8t8 input:where(.svelte-1nvn8t8):focus {border-color:#ffffff;}input[type="number"].svelte-1nvn8t8::-webkit-outer-spin-button,\n  input[type="number"].svelte-1nvn8t8::-webkit-inner-spin-button {-webkit-appearance:none;margin:0;}input[type="number"].svelte-1nvn8t8 {-moz-appearance:textfield;appearance:textfield;}.remove-btn.svelte-1nvn8t8 {font-family:var(--font-styled);background:transparent;border:none;border-radius:0px;color:#888888;cursor:pointer;font-size:var(--font-size-sm);height:22px;padding:0 4px;line-height:1;display:flex;align-items:center;justify-content:center;}.remove-btn.svelte-1nvn8t8:hover {color:#ff5555;background:transparent;}'
  };
  function StatRow($$anchor, $$props) {
    push($$props, false);
    append_styles2($$anchor, $$css6);
    const tagColor = mutable_source();
    const matchingEditStats = mutable_source();
    const displayedEditStats = mutable_source();
    const selectedOptionLabel = mutable_source();
    onMount(() => {
      const root17 = Lens.settingsRoot;
      root17.addEventListener("click", handleWindowClick);
      return () => root17.removeEventListener("click", handleWindowClick);
    });
    let stat = prop($$props, "stat", 8);
    let allowedStats = prop($$props, "allowedStats", 24, () => []);
    let groupLabel = prop($$props, "groupLabel", 8, "");
    let value = prop($$props, "value", 24, () => ({}));
    let disabled = prop($$props, "disabled", 8, false);
    let isWeighted = prop($$props, "isWeighted", 8, false);
    let showToggle = prop($$props, "showToggle", 8, true);
    const dispatch = createEventDispatcher();
    let isEditingStat = mutable_source(false);
    let editQuery = mutable_source("");
    let highlightedIndex = mutable_source(-1);
    let dropdownEl = mutable_source();
    let visibleStatCount = mutable_source(50);
    let editInputEl = mutable_source();
    let rowWrapperEl = mutable_source();
    let isOptionMenuOpen = mutable_source(false);
    async function scrollHighlightedIntoView() {
      await tick();
      get(dropdownEl)?.querySelector("li.highlighted")?.scrollIntoView({ block: "nearest" });
    }
    function moveHighlight(dir) {
      const shown = get(displayedEditStats).length;
      if (shown === 0) return;
      if (dir === 1) {
        if (get(highlightedIndex) + 1 >= shown && shown < get(matchingEditStats).length) {
          set(visibleStatCount, get(visibleStatCount) + 50);
          set(highlightedIndex, get(highlightedIndex) + 1);
        } else {
          set(highlightedIndex, (get(highlightedIndex) + 1) % shown);
        }
      } else {
        set(highlightedIndex, (get(highlightedIndex) - 1 + shown) % shown);
      }
      scrollHighlightedIntoView();
    }
    function updateField(field, val) {
      const updated = { ...value() };
      if (val === "" || val === null || val === void 0) {
        delete updated[field];
      } else {
        updated[field] = val;
      }
      dispatch("change", updated);
    }
    function getTagColor(label) {
      const l = (label || "").toLowerCase();
      if (l.includes("pseudo")) return "#005DBD";
      if (l.includes("crafted")) return "#D1D1D1";
      if (l.includes("explicit")) return "#57AFF1";
      if (l.includes("implicit")) return "#625F15";
      if (l.includes("fractured")) return "#A08F5F";
      if (l.includes("enchant")) return "#89549A";
      if (l.includes("scourge")) return "#FF6E25";
      if (l.includes("crucible")) return "#FF7339";
      if (l.includes("mercenary")) return "#8C6F3C";
      return "#888888";
    }
    async function startEditingStat() {
      set(isEditingStat, true);
      set(editQuery, stat().text || "");
      set(highlightedIndex, 0);
      set(visibleStatCount, 50);
      await tick();
      get(editInputEl)?.focus();
    }
    function selectEditedStat(nextStat) {
      set(isEditingStat, false);
      set(highlightedIndex, -1);
      dispatch("changeStat", nextStat);
    }
    function handleEditKeyDown(e) {
      if (e.key === "Enter" && e.shiftKey) {
        set(isEditingStat, false);
        set(highlightedIndex, -1);
        get(editInputEl)?.blur();
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        set(isEditingStat, false);
        set(highlightedIndex, -1);
        get(editInputEl)?.blur();
        return;
      }
      if (e.key === "Enter" && get(editQuery).trim() === "") {
        set(isEditingStat, false);
        set(highlightedIndex, -1);
        get(editInputEl)?.blur();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        e.stopPropagation();
        if (get(displayedEditStats).length > 0) {
          moveHighlight(1);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        e.stopPropagation();
        if (get(displayedEditStats).length > 0) {
          moveHighlight(-1);
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        e.stopPropagation();
        if (get(highlightedIndex) >= 0 && get(highlightedIndex) < get(displayedEditStats).length) {
          selectEditedStat(get(displayedEditStats)[get(highlightedIndex)]);
        } else if (get(displayedEditStats).length > 0) {
          selectEditedStat(get(displayedEditStats)[0]);
        } else {
          set(isEditingStat, false);
        }
      }
    }
    function handleDropdownScroll(e) {
      const target = e.currentTarget;
      if (target.scrollTop + target.clientHeight >= target.scrollHeight - 60) {
        if (get(visibleStatCount) < get(matchingEditStats).length) {
          set(visibleStatCount, get(visibleStatCount) + 50);
        }
      }
    }
    function handleWindowClick(e) {
      if (!get(rowWrapperEl)) return;
      if (!e.composedPath().includes(get(rowWrapperEl))) {
        set(isEditingStat, false);
        set(isOptionMenuOpen, false);
      }
    }
    legacy_pre_effect(() => (deep_read_state(groupLabel()), deep_read_state(stat())), () => {
      set(tagColor, getTagColor(groupLabel() || stat().type));
    });
    legacy_pre_effect(() => (get(editQuery), deep_read_state(allowedStats())), () => {
      set(matchingEditStats, get(editQuery).trim() ? allowedStats().filter((item) => {
        const tokens = get(editQuery).toLowerCase().trim().split(/\s+/);
        const targetText = (item.text || "").toLowerCase();
        const targetLabel = (item.groupLabel || "").toLowerCase();
        const targetType = (item.type || "").toLowerCase();
        return tokens.every((token) => targetText.includes(token) || targetLabel.includes(token) || targetType.includes(token));
      }) : allowedStats());
    });
    legacy_pre_effect(() => (get(matchingEditStats), get(visibleStatCount)), () => {
      set(displayedEditStats, get(matchingEditStats).slice(0, get(visibleStatCount)));
    });
    legacy_pre_effect(() => (deep_read_state(stat()), deep_read_state(value())), () => {
      set(selectedOptionLabel, (() => {
        const opts = stat().option?.options || [];
        if (value()?.option === void 0 || value()?.option === null || value()?.option === "") {
          return "Any";
        }
        const found = opts.find((o) => String(o.id) === String(value().option));
        return found ? found.text : "Any";
      })());
    });
    legacy_pre_effect_reset();
    init();
    var div = root_10();
    let classes;
    var node = child(div);
    {
      var consequent = ($$anchor2) => {
        {
          let $0 = derived_safe_equal(() => !disabled());
          Check($$anchor2, {
            get checked() {
              return get($0);
            },
            onchange: () => dispatch("toggleDisabled")
          });
        }
      };
      if_block(node, ($$render) => {
        if (showToggle()) $$render(consequent);
      });
    }
    var node_1 = sibling(node, 2);
    {
      var consequent_2 = ($$anchor2) => {
        var div_1 = root_36();
        var input = child(div_1);
        remove_input_defaults(input);
        bind_this(input, ($$value) => set(editInputEl, $$value), () => get(editInputEl));
        var node_2 = sibling(input, 2);
        {
          var consequent_1 = ($$anchor3) => {
            var ul = root_29();
            each(ul, 5, () => get(displayedEditStats), index, ($$anchor4, statItem, idx) => {
              const itemTagCol = derived_safe_equal(() => (get(statItem), untrack(() => getTagColor(get(statItem).groupLabel || get(statItem).type))));
              var li = root_111();
              let classes_1;
              var span = child(li);
              var text2 = only_child(span, true);
              var node_3 = sibling(span, 2);
              RealmIcon(node_3, {
                get realms() {
                  return get(statItem), untrack(() => get(statItem).realms);
                }
              });
              var node_4 = sibling(node_3, 2);
              StatColorText(node_4, {
                className: "dropdown-text",
                get text() {
                  return get(statItem), untrack(() => get(statItem).text);
                }
              });
              reset(li);
              template_effect(() => {
                classes_1 = set_class(li, 1, "svelte-1nvn8t8", null, classes_1, {
                  highlighted: get(highlightedIndex) === idx,
                  selected: get(statItem).id === stat().id
                });
                set_style(span, `border-color: ${get(itemTagCol) ?? ""}; color: ${get(itemTagCol) ?? ""};`);
                set_text(text2, (get(statItem), untrack(() => get(statItem).groupLabel || get(statItem).type)));
              });
              event("mousedown", li, preventDefault(() => selectEditedStat(get(statItem))));
              append($$anchor4, li);
            });
            reset(ul);
            bind_this(ul, ($$value) => set(dropdownEl, $$value), () => get(dropdownEl));
            event("scroll", ul, handleDropdownScroll);
            event("wheel", ul, stopPropagation(function($$arg) {
              bubble_event.call(this, $$props, $$arg);
            }));
            append($$anchor3, ul);
          };
          if_block(node_2, ($$render) => {
            if (get(displayedEditStats), untrack(() => get(displayedEditStats).length > 0)) $$render(consequent_1);
          });
        }
        reset(div_1);
        bind_value(input, () => get(editQuery), ($$value) => set(editQuery, $$value));
        event("input", input, () => {
          set(highlightedIndex, get(editQuery).trim() ? 0 : -1);
          set(visibleStatCount, 50);
        });
        event("keydown", input, handleEditKeyDown);
        append($$anchor2, div_1);
      };
      var alternate = ($$anchor2) => {
        var div_2 = root_45();
        var span_1 = child(div_2);
        var text_1 = only_child(span_1, true);
        var span_2 = sibling(span_1, 2);
        var node_5 = child(span_2);
        StatColorText(node_5, {
          get text() {
            return deep_read_state(stat()), untrack(() => stat().text);
          }
        });
        reset(span_2);
        reset(div_2);
        template_effect(() => {
          set_style(span_1, `border-color: ${get(tagColor) ?? ""}; color: ${get(tagColor) ?? ""};`);
          set_text(text_1, (deep_read_state(groupLabel()), deep_read_state(stat()), untrack(() => groupLabel() || stat().type)));
        });
        event("click", div_2, startEditingStat);
        append($$anchor2, div_2);
      };
      if_block(node_1, ($$render) => {
        if (get(isEditingStat)) $$render(consequent_2);
        else $$render(alternate, -1);
      });
    }
    var div_3 = sibling(node_1, 2);
    var node_6 = child(div_3);
    {
      var consequent_3 = ($$anchor2) => {
        var input_1 = root_52();
        remove_input_defaults(input_1);
        template_effect(() => set_value(input_1, (deep_read_state(value()), untrack(() => value()?.weight ?? ""))));
        event("input", input_1, (e) => updateField("weight", e.currentTarget.value));
        append($$anchor2, input_1);
      };
      if_block(node_6, ($$render) => {
        if (isWeighted()) $$render(consequent_3);
      });
    }
    var node_7 = sibling(node_6, 2);
    {
      var consequent_5 = ($$anchor2) => {
        var div_4 = root_8();
        var button = child(div_4);
        var span_3 = child(button);
        var text_2 = only_child(span_3, true);
        next(2);
        reset(button);
        var node_8 = sibling(button, 2);
        {
          var consequent_4 = ($$anchor3) => {
            var ul_1 = root_7();
            var li_1 = child(ul_1);
            let classes_2;
            var node_9 = sibling(li_1, 2);
            each(
              node_9,
              1,
              () => (deep_read_state(stat()), untrack(() => stat().option.options)),
              index,
              ($$anchor4, opt) => {
                var li_2 = root_62();
                let classes_3;
                var text_3 = only_child(li_2, true);
                template_effect(
                  ($0) => {
                    classes_3 = set_class(li_2, 1, "", null, classes_3, { selected: $0 });
                    set_text(text_3, (get(opt), untrack(() => get(opt).text)));
                  },
                  [() => String(value()?.option) === String(get(opt).id)]
                );
                event("mousedown", li_2, preventDefault(() => {
                  const parsed = typeof get(opt).id === "number" || !Number.isNaN(Number(get(opt).id)) ? Number(get(opt).id) : get(opt).id;
                  updateField("option", parsed);
                  set(isOptionMenuOpen, false);
                }));
                append($$anchor4, li_2);
              }
            );
            reset(ul_1);
            template_effect(() => classes_2 = set_class(li_1, 1, "", null, classes_2, {
              selected: value()?.option === void 0 || value()?.option === null || value()?.option === ""
            }));
            event("mousedown", li_1, preventDefault(() => {
              updateField("option", null);
              set(isOptionMenuOpen, false);
            }));
            event("wheel", ul_1, stopPropagation(function($$arg) {
              bubble_event.call(this, $$props, $$arg);
            }));
            append($$anchor3, ul_1);
          };
          if_block(node_8, ($$render) => {
            if (get(isOptionMenuOpen)) $$render(consequent_4);
          });
        }
        reset(div_4);
        template_effect(() => set_text(text_2, get(selectedOptionLabel)));
        event("click", button, () => set(isOptionMenuOpen, !get(isOptionMenuOpen)));
        append($$anchor2, div_4);
      };
      var alternate_1 = ($$anchor2) => {
        var div_5 = root_9();
        var input_2 = child(div_5);
        remove_input_defaults(input_2);
        var input_3 = sibling(input_2, 2);
        remove_input_defaults(input_3);
        reset(div_5);
        template_effect(() => {
          set_value(input_2, (deep_read_state(value()), untrack(() => value()?.min ?? "")));
          set_value(input_3, (deep_read_state(value()), untrack(() => value()?.max ?? "")));
        });
        event("input", input_2, (e) => updateField("min", e.currentTarget.value));
        event("input", input_3, (e) => updateField("max", e.currentTarget.value));
        append($$anchor2, div_5);
      };
      if_block(node_7, ($$render) => {
        if (deep_read_state(stat()), untrack(() => stat().option?.options && stat().option.options.length > 0)) $$render(consequent_5);
        else $$render(alternate_1, -1);
      });
    }
    var button_1 = sibling(node_7, 2);
    reset(div_3);
    reset(div);
    bind_this(div, ($$value) => set(rowWrapperEl, $$value), () => get(rowWrapperEl));
    template_effect(() => classes = set_class(div, 1, "stat-row svelte-1nvn8t8", null, classes, {
      "is-editing": get(isEditingStat),
      "is-disabled": disabled()
    }));
    event("click", button_1, () => dispatch("remove"));
    append($$anchor, div);
    pop();
  }

  // lib/trade/components/drawer/StatGroupUI.svelte
  var root_112 = from_html(`<li> </li>`);
  var root_210 = from_html(`<ul class="dropdown group-type-dropdown svelte-4jzktf"></ul>`);
  var root_37 = from_html(`<span class="collapsed-badge svelte-4jzktf"> </span>`);
  var root_46 = from_html(`<div class="group-value-inputs svelte-4jzktf"><input type="number" placeholder="Min" class="svelte-4jzktf"/> <input type="number" placeholder="Max" class="svelte-4jzktf"/></div>`);
  var root_53 = from_html(`<button type="button" class="delete-group-btn svelte-4jzktf">\u2715</button>`);
  var root_63 = from_html(`<li><span class="stat-tag svelte-4jzktf"> </span> <!> <!></li>`);
  var root_72 = from_html(`<ul class="stat-dropdown svelte-4jzktf"></ul>`);
  var root_82 = from_html(`<div class="group-stats svelte-4jzktf"></div> <div><input type="text" class="add-stat-input svelte-4jzktf" placeholder="+ Add Stat Filter" autocomplete="off"/> <!></div>`, 1);
  var root_92 = from_html(`<div><div class="group-header svelte-4jzktf" role="button" tabindex="0"><div class="header-left svelte-4jzktf"><div class="group-type-wrapper svelte-4jzktf"><button type="button" class="group-type-select svelte-4jzktf"><span> </span> <span class="type-chevron svelte-4jzktf">\u25BE</span></button> <!></div> <!></div> <div class="header-right svelte-4jzktf"><!> <!></div></div> <!></div>`);
  var $$css7 = {
    hash: "svelte-4jzktf",
    code: '.stat-group-card.svelte-4jzktf {background:#000000;border:1px solid #777777;border-radius:0px;display:flex;flex-direction:column;gap:0.35rem;padding:4px 6px;box-sizing:border-box;width:100%;margin-top:0;}.stat-group-card.is-collapsed.svelte-4jzktf {background:#000000;border-color:#555555;}.group-header.svelte-4jzktf {display:flex;justify-content:space-between;align-items:center;gap:0.4rem;cursor:pointer;user-select:none;padding:2px 4px;height:26px;background:#050505;border-bottom:none;border-radius:0px;box-sizing:border-box;}.header-left.svelte-4jzktf {display:flex;align-items:center;gap:0.35rem;}.group-type-wrapper.svelte-4jzktf {position:relative;}.collapsed-badge.svelte-4jzktf {font-family:var(--font-styled);font-size:var(--font-size-sm);color:#888888;}.header-right.svelte-4jzktf {display:flex;align-items:center;gap:0.35rem;}.group-type-select.svelte-4jzktf {font-family:var(--font-styled);font-size:var(--font-size-sm);line-height:var(--leading-normal);height:22px;background:#000000;border:1px solid var(--color-mod-pseudo);border-radius:0px;color:#ffffff;padding:0 6px;outline:none;cursor:pointer;display:flex;align-items:center;gap:0.35rem;}.group-type-select.svelte-4jzktf:hover,\n  .group-type-select.svelte-4jzktf:focus,\n  .group-type-select[aria-expanded="true"].svelte-4jzktf {border-color:#ffffff;}.type-chevron.svelte-4jzktf {color:#888888;font-size:9px;}.group-type-dropdown.svelte-4jzktf {position:absolute;top:100%;left:0;min-width:150px;margin:2px 0 0 0;list-style:none;}.group-value-inputs.svelte-4jzktf {display:flex;gap:0.2rem;}.group-value-inputs.svelte-4jzktf input:where(.svelte-4jzktf) {font-family:var(--font-styled);font-size:var(--font-size-sm);width:48px;height:22px;background:#000000;border:1px solid var(--color-mod-pseudo);border-radius:0px;color:#ffffff;padding:0 4px;outline:none;text-align:center;box-sizing:border-box;}.group-value-inputs.svelte-4jzktf input:where(.svelte-4jzktf):hover,\n  .group-value-inputs.svelte-4jzktf input:where(.svelte-4jzktf):focus {border-color:#ffffff;}input[type="number"].svelte-4jzktf::-webkit-outer-spin-button,\n  input[type="number"].svelte-4jzktf::-webkit-inner-spin-button {-webkit-appearance:none;margin:0;}input[type="number"].svelte-4jzktf {-moz-appearance:textfield;appearance:textfield;}.delete-group-btn.svelte-4jzktf {font-family:var(--font-styled);background:transparent;border:none;border-radius:0px;color:#888888;cursor:pointer;font-size:var(--font-size-sm);height:22px;padding:0 4px;line-height:1;display:flex;align-items:center;justify-content:center;}.delete-group-btn.svelte-4jzktf:hover {color:#ff5555;background:transparent;}.group-stats.svelte-4jzktf {display:flex;flex-direction:column;gap:0.25rem;}.add-stat-container.svelte-4jzktf {position:relative;width:100%;}.add-stat-input.svelte-4jzktf {font-family:var(--font-styled);font-size:var(--font-size-sm);line-height:var(--leading-normal);height:26px;width:100%;background:#000000;border:1px dashed var(--color-mod-pseudo);border-radius:0px;color:#ffffff;padding:0 6px;box-sizing:border-box;outline:none;text-align:left;}.add-stat-input.svelte-4jzktf:placeholder-shown {text-align:center;}.add-stat-input.svelte-4jzktf:hover,\n  .add-stat-input.svelte-4jzktf:focus {border-style:solid;border-color:#ffffff;text-align:left;}.stat-dropdown.svelte-4jzktf {position:absolute;top:100%;left:0;right:0;max-height:260px;overflow-y:auto;overscroll-behavior:contain;background:#000000;border:1px solid #ffffff;border-radius:0px;list-style:none;padding:1px 0;margin:2px 0 0 0;z-index:1000;box-shadow:0 8px 24px rgba(0, 0, 0, 0.85);scrollbar-width:thin;scrollbar-color:#555555 #000000;}.stat-dropdown.svelte-4jzktf::-webkit-scrollbar {width:6px;}.stat-dropdown.svelte-4jzktf::-webkit-scrollbar-track {background:#000000;}.stat-dropdown.svelte-4jzktf::-webkit-scrollbar-thumb {background:#555555;}.stat-dropdown.svelte-4jzktf li:where(.svelte-4jzktf) {font-family:var(--font-styled);font-size:var(--font-size-sm);line-height:var(--leading-normal);padding:1px 4px;cursor:pointer;color:var(--color-tier-neutral);background:#000000;display:flex;align-items:center;gap:0.35rem;white-space:nowrap;overflow:hidden;}.stat-dropdown.svelte-4jzktf li:where(.svelte-4jzktf):hover,\n  .stat-dropdown.svelte-4jzktf li.highlighted:where(.svelte-4jzktf) {background:#545454;color:#ffffff;}.stat-tag.svelte-4jzktf {font-size:10px;font-weight:400;text-transform:capitalize;padding:0px 3px;border:1px solid;border-radius:0px;background:#000000;white-space:nowrap;flex-shrink:0;}.dropdown-text.svelte-4jzktf {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}'
  };
  function StatGroupUI($$anchor, $$props) {
    push($$props, false);
    append_styles2($$anchor, $$css7);
    const isWeighted = mutable_source();
    const hasValueInputs = mutable_source();
    const activeGroupTypeLabel = mutable_source();
    const flatStats = mutable_source();
    const allowedStats = mutable_source();
    const allMatchingStats = mutable_source();
    const displayedStats = mutable_source();
    const activeStatsCount = mutable_source();
    onMount(() => {
      const root17 = Lens.settingsRoot;
      root17.addEventListener("click", handleWindowClick);
      return () => root17.removeEventListener("click", handleWindowClick);
    });
    let group = prop($$props, "group", 8);
    let statCatalog = prop($$props, "statCatalog", 24, () => []);
    let canDelete = prop($$props, "canDelete", 8, true);
    let showToggle = prop($$props, "showToggle", 8, true);
    const dispatch = createEventDispatcher();
    let searchQuery = mutable_source("");
    let isDropdownOpen = mutable_source(false);
    let isTypeMenuOpen = mutable_source(false);
    let highlightedIndex = mutable_source(-1);
    let visibleStatCount = mutable_source(50);
    let dropdownEl = mutable_source();
    let searchboxEl = mutable_source();
    let addStatInputEl = mutable_source();
    let typeWrapperEl = mutable_source();
    const GROUP_TYPES = [
      { id: "and", label: "And" },
      { id: "not", label: "Not" },
      { id: "if", label: "If" },
      { id: "count", label: "Count" },
      { id: "weight", label: "Weighted Sum" },
      { id: "weight2", label: "Weighted Sum 2" },
      { id: "crucible", label: "Crucible Passive Tree" },
      { id: "mercenary", label: "Mercenary" }
    ];
    function requiresGroupValue(t) {
      return ["count", "weight", "weight2", "crucible", "mercenary"].includes(t);
    }
    function getTagColor(label) {
      const l = (label || "").toLowerCase();
      if (l.includes("pseudo")) return "#005DBD";
      if (l.includes("crafted")) return "#D1D1D1";
      if (l.includes("explicit")) return "#57AFF1";
      if (l.includes("implicit")) return "#625F15";
      if (l.includes("fractured")) return "#A08F5F";
      if (l.includes("enchant")) return "#89549A";
      if (l.includes("scourge")) return "#FF6E25";
      if (l.includes("crucible")) return "#FF7339";
      if (l.includes("mercenary")) return "#8C6F3C";
      return "#888888";
    }
    function handleDropdownScroll(e) {
      const target = e.currentTarget;
      if (target.scrollTop + target.clientHeight >= target.scrollHeight - 60) {
        if (get(visibleStatCount) < get(allMatchingStats).length) {
          set(visibleStatCount, get(visibleStatCount) + 50);
        }
      }
    }
    async function scrollHighlightedIntoView() {
      await tick();
      get(dropdownEl)?.querySelector("li.highlighted")?.scrollIntoView({ block: "nearest" });
    }
    function moveHighlight(dir) {
      const shown = get(displayedStats).length;
      if (shown === 0) return;
      if (dir === 1) {
        if (get(highlightedIndex) + 1 >= shown && shown < get(allMatchingStats).length) {
          set(visibleStatCount, get(visibleStatCount) + 50);
          set(highlightedIndex, get(highlightedIndex) + 1);
        } else {
          set(highlightedIndex, (get(highlightedIndex) + 1) % shown);
        }
      } else {
        set(highlightedIndex, (get(highlightedIndex) - 1 + shown) % shown);
      }
      scrollHighlightedIntoView();
    }
    function handleSelect(stat) {
      dispatch("addStat", stat);
      set(searchQuery, "");
      set(isDropdownOpen, false);
      set(highlightedIndex, -1);
    }
    function handleKeyDown(e) {
      if (e.key === "Enter" && e.shiftKey) {
        set(isDropdownOpen, false);
        set(highlightedIndex, -1);
        get(addStatInputEl)?.blur();
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        set(isDropdownOpen, false);
        set(highlightedIndex, -1);
        get(addStatInputEl)?.blur();
        return;
      }
      if (e.key === "Enter" && get(searchQuery).trim() === "" && get(highlightedIndex) < 0) {
        set(isDropdownOpen, false);
        set(highlightedIndex, -1);
        get(addStatInputEl)?.blur();
        return;
      }
      if (!get(isDropdownOpen) && get(displayedStats).length > 0) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          set(isDropdownOpen, true);
          set(highlightedIndex, 0);
          e.preventDefault();
          e.stopPropagation();
          return;
        }
      }
      if (!get(isDropdownOpen)) {
        if (e.key === "Enter") {
          if (get(searchQuery).trim() === "") {
            get(addStatInputEl)?.blur();
            return;
          }
          e.preventDefault();
          e.stopPropagation();
        }
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        e.stopPropagation();
        moveHighlight(1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        e.stopPropagation();
        moveHighlight(-1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        e.stopPropagation();
        if (get(highlightedIndex) >= 0 && get(highlightedIndex) < get(displayedStats).length) {
          handleSelect(get(displayedStats)[get(highlightedIndex)]);
        } else if (get(displayedStats).length > 0) {
          handleSelect(get(displayedStats)[0]);
        }
      }
    }
    function handleWindowClick(e) {
      const path = e.composedPath();
      if (!get(searchboxEl) || !path.includes(get(searchboxEl))) set(isDropdownOpen, false);
      if (!get(typeWrapperEl) || !path.includes(get(typeWrapperEl))) set(isTypeMenuOpen, false);
    }
    function handleHeaderClick(e) {
      if (get(typeWrapperEl) && e.composedPath().includes(get(typeWrapperEl))) return;
      dispatch("toggleCollapse");
    }
    function updateGroupVal(field, val) {
      const next2 = { ...group().value || {} };
      if (val === "" || val === null || val === void 0) {
        delete next2[field];
      } else {
        next2[field] = val;
      }
      dispatch("changeValue", next2);
    }
    legacy_pre_effect(() => deep_read_state(group()), () => {
      set(isWeighted, group().type === "weight" || group().type === "weight2");
    });
    legacy_pre_effect(() => deep_read_state(group()), () => {
      set(hasValueInputs, requiresGroupValue(group().type));
    });
    legacy_pre_effect(() => deep_read_state(group()), () => {
      set(activeGroupTypeLabel, GROUP_TYPES.find((gt) => gt.id === group().type)?.label || group().type);
    });
    legacy_pre_effect(() => deep_read_state(statCatalog()), () => {
      set(flatStats, statCatalog().flatMap((g) => (g.entries || []).map((e) => ({ ...e, groupLabel: g.label || g.id }))));
    });
    legacy_pre_effect(() => (get(flatStats), deep_read_state(group())), () => {
      set(allowedStats, get(flatStats).filter((item) => {
        const typeLower = (item.type || "").toLowerCase();
        const labelLower = (item.groupLabel || "").toLowerCase();
        if (group().type === "mercenary") {
          return typeLower === "mercenary" || labelLower.includes("mercenary");
        }
        if (group().type === "crucible") {
          return typeLower === "crucible" || labelLower.includes("crucible");
        }
        return true;
      }));
    });
    legacy_pre_effect(() => (get(searchQuery), get(allowedStats)), () => {
      set(allMatchingStats, get(searchQuery).trim() ? get(allowedStats).filter((item) => {
        const tokens = get(searchQuery).toLowerCase().trim().split(/\s+/);
        const targetText = (item.text || "").toLowerCase();
        const targetLabel = (item.groupLabel || "").toLowerCase();
        const targetType = (item.type || "").toLowerCase();
        return tokens.every((token) => targetText.includes(token) || targetLabel.includes(token) || targetType.includes(token));
      }) : get(allowedStats));
    });
    legacy_pre_effect(() => (get(allMatchingStats), get(visibleStatCount)), () => {
      set(displayedStats, get(allMatchingStats).slice(0, get(visibleStatCount)));
    });
    legacy_pre_effect(() => deep_read_state(group()), () => {
      set(activeStatsCount, (group().filters || []).filter((f) => !f.disabled && !f.outOfRealm).length);
    });
    legacy_pre_effect_reset();
    init();
    var div = root_92();
    let classes;
    var div_1 = child(div);
    var div_2 = child(div_1);
    var div_3 = child(div_2);
    var button = child(div_3);
    var span = child(button);
    var text2 = only_child(span, true);
    next(2);
    reset(button);
    var node = sibling(button, 2);
    {
      var consequent = ($$anchor2) => {
        var ul = root_210();
        each(ul, 5, () => GROUP_TYPES, index, ($$anchor3, gt) => {
          var li = root_112();
          let classes_1;
          var text_1 = only_child(li, true);
          template_effect(() => {
            classes_1 = set_class(li, 1, "", null, classes_1, { selected: get(gt).id === group().type });
            set_text(text_1, (get(gt), untrack(() => get(gt).label)));
          });
          event("mousedown", li, preventDefault(() => {
            dispatch("changeType", get(gt).id);
            set(isTypeMenuOpen, false);
          }));
          append($$anchor3, li);
        });
        reset(ul);
        event("wheel", ul, stopPropagation(function($$arg) {
          bubble_event.call(this, $$props, $$arg);
        }));
        append($$anchor2, ul);
      };
      if_block(node, ($$render) => {
        if (get(isTypeMenuOpen)) $$render(consequent);
      });
    }
    reset(div_3);
    bind_this(div_3, ($$value) => set(typeWrapperEl, $$value), () => get(typeWrapperEl));
    var node_1 = sibling(div_3, 2);
    {
      var consequent_1 = ($$anchor2) => {
        var span_1 = root_37();
        var text_2 = only_child(span_1);
        template_effect(() => set_text(text_2, `(${get(activeStatsCount) ?? ""} stats)`));
        append($$anchor2, span_1);
      };
      if_block(node_1, ($$render) => {
        if (deep_read_state(group()), untrack(() => group().collapsed)) $$render(consequent_1);
      });
    }
    reset(div_2);
    var div_4 = sibling(div_2, 2);
    var node_2 = child(div_4);
    {
      var consequent_2 = ($$anchor2) => {
        var div_5 = root_46();
        var input = child(div_5);
        remove_input_defaults(input);
        var input_1 = sibling(input, 2);
        remove_input_defaults(input_1);
        reset(div_5);
        template_effect(() => {
          set_value(input, (deep_read_state(group()), untrack(() => group().value?.min ?? "")));
          set_value(input_1, (deep_read_state(group()), untrack(() => group().value?.max ?? "")));
        });
        event("input", input, (e) => updateGroupVal("min", e.currentTarget.value));
        event("input", input_1, (e) => updateGroupVal("max", e.currentTarget.value));
        event("click", div_5, stopPropagation(function($$arg) {
          bubble_event.call(this, $$props, $$arg);
        }));
        append($$anchor2, div_5);
      };
      if_block(node_2, ($$render) => {
        if (get(hasValueInputs)) $$render(consequent_2);
      });
    }
    var node_3 = sibling(node_2, 2);
    {
      var consequent_3 = ($$anchor2) => {
        var button_1 = root_53();
        event("click", button_1, stopPropagation(() => dispatch("deleteGroup")));
        append($$anchor2, button_1);
      };
      if_block(node_3, ($$render) => {
        if (canDelete()) $$render(consequent_3);
      });
    }
    reset(div_4);
    reset(div_1);
    var node_4 = sibling(div_1, 2);
    {
      var consequent_6 = ($$anchor2) => {
        var fragment = root_82();
        var div_6 = first_child(fragment);
        each(div_6, 5, () => (deep_read_state(group()), untrack(() => group().filters)), index, ($$anchor3, item, index2) => {
          var fragment_1 = comment();
          var node_5 = first_child(fragment_1);
          {
            var consequent_4 = ($$anchor4) => {
              const matchedStat = derived_safe_equal(() => (get(item), get(flatStats), untrack(() => get(item).statEntry || get(flatStats).find((s) => s.id === get(item).id) || { id: get(item).id, text: get(item).id, type: "stat" })));
              {
                let $0 = derived_safe_equal(() => (get(item), deep_read_state(get(matchedStat)), untrack(() => get(item).groupLabel || get(matchedStat).groupLabel || get(matchedStat).type)));
                let $1 = derived_safe_equal(() => (get(item), untrack(() => get(item).value || {})));
                let $2 = derived_safe_equal(() => (get(item), untrack(() => Boolean(get(item).disabled))));
                StatRow($$anchor4, {
                  get stat() {
                    return get(matchedStat);
                  },
                  get allowedStats() {
                    return get(allowedStats);
                  },
                  get showToggle() {
                    return showToggle();
                  },
                  get groupLabel() {
                    return get($0);
                  },
                  get value() {
                    return get($1);
                  },
                  get disabled() {
                    return get($2);
                  },
                  get isWeighted() {
                    return get(isWeighted);
                  },
                  $$events: {
                    toggleDisabled: () => dispatch("toggleStatDisabled", index2),
                    change: (e) => dispatch("updateStatValue", { index: index2, value: e.detail }),
                    changeStat: (e) => dispatch("updateStatEntry", { index: index2, stat: e.detail }),
                    remove: () => dispatch("removeStat", index2)
                  }
                });
              }
            };
            if_block(node_5, ($$render) => {
              if (get(item), untrack(() => !get(item).outOfRealm)) $$render(consequent_4);
            });
          }
          append($$anchor3, fragment_1);
        });
        reset(div_6);
        var div_7 = sibling(div_6, 2);
        var input_2 = child(div_7);
        remove_input_defaults(input_2);
        bind_this(input_2, ($$value) => set(addStatInputEl, $$value), () => get(addStatInputEl));
        var node_6 = sibling(input_2, 2);
        {
          var consequent_5 = ($$anchor3) => {
            var ul_1 = root_72();
            each(ul_1, 5, () => get(displayedStats), index, ($$anchor4, statItem, idx) => {
              const tagCol = derived_safe_equal(() => (get(statItem), untrack(() => getTagColor(get(statItem).groupLabel))));
              var li_1 = root_63();
              let classes_2;
              var span_2 = child(li_1);
              var text_3 = only_child(span_2, true);
              var node_7 = sibling(span_2, 2);
              RealmIcon(node_7, {
                get realms() {
                  return get(statItem), untrack(() => get(statItem).realms);
                }
              });
              var node_8 = sibling(node_7, 2);
              StatColorText(node_8, {
                className: "dropdown-text",
                get text() {
                  return get(statItem), untrack(() => get(statItem).text);
                }
              });
              reset(li_1);
              template_effect(() => {
                classes_2 = set_class(li_1, 1, "svelte-4jzktf", null, classes_2, { highlighted: get(highlightedIndex) === idx });
                set_style(span_2, `border-color: ${get(tagCol) ?? ""}; color: ${get(tagCol) ?? ""};`);
                set_text(text_3, (get(statItem), untrack(() => get(statItem).groupLabel)));
              });
              event("mousedown", li_1, preventDefault(() => handleSelect(get(statItem))));
              append($$anchor4, li_1);
            });
            reset(ul_1);
            bind_this(ul_1, ($$value) => set(dropdownEl, $$value), () => get(dropdownEl));
            event("scroll", ul_1, handleDropdownScroll);
            event("wheel", ul_1, stopPropagation(function($$arg) {
              bubble_event.call(this, $$props, $$arg);
            }));
            append($$anchor3, ul_1);
          };
          if_block(node_6, ($$render) => {
            if (get(isDropdownOpen), get(displayedStats), untrack(() => get(isDropdownOpen) && get(displayedStats).length > 0)) $$render(consequent_5);
          });
        }
        reset(div_7);
        bind_this(div_7, ($$value) => set(searchboxEl, $$value), () => get(searchboxEl));
        template_effect(() => set_class(div_7, 1, `add-stat-container stat-searchbox-${(deep_read_state(group()), untrack(() => group().id)) ?? ""}`, "svelte-4jzktf"));
        bind_value(input_2, () => get(searchQuery), ($$value) => set(searchQuery, $$value));
        event("focus", input_2, () => {
          set(isDropdownOpen, true);
          set(highlightedIndex, -1);
          set(visibleStatCount, 50);
        });
        event("input", input_2, () => {
          set(isDropdownOpen, true);
          set(highlightedIndex, get(searchQuery).trim() ? 0 : -1);
          set(visibleStatCount, 50);
        });
        event("keydown", input_2, handleKeyDown);
        append($$anchor2, fragment);
      };
      if_block(node_4, ($$render) => {
        if (deep_read_state(group()), untrack(() => !group().collapsed)) $$render(consequent_6);
      });
    }
    reset(div);
    template_effect(() => {
      classes = set_class(div, 1, "stat-group-card svelte-4jzktf", null, classes, { "is-collapsed": group().collapsed });
      set_attribute2(button, "aria-expanded", get(isTypeMenuOpen));
      set_text(text2, get(activeGroupTypeLabel));
    });
    event("click", button, () => set(isTypeMenuOpen, !get(isTypeMenuOpen)));
    event("click", div_1, handleHeaderClick);
    event("keydown", div_1, (e) => {
      if (e.target !== e.currentTarget) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        dispatch("toggleCollapse");
      }
    });
    append($$anchor, div);
    pop();
  }

  // lib/trade/utilis/tradePayload.ts
  function hasValidNumber(num) {
    return num !== void 0 && num !== null && num !== "" && !isNaN(Number(num));
  }
  function isEmptyStatGroup(g) {
    const noFilters = !g.filters?.length;
    const noValue = !g.value || !hasValidNumber(g.value.min) && !hasValidNumber(g.value.max);
    return noFilters && noValue;
  }
  function trimTrailingEmptyGroup(groups) {
    return groups.length && isEmptyStatGroup(groups[groups.length - 1]) ? groups.slice(0, -1) : groups;
  }

  // lib/trade/components/drawer/StatGroupsSection.svelte
  var root14 = from_html(`<li class="svelte-19tlgp1"> </li>`);
  var root_113 = from_html(`<li class="divider svelte-19tlgp1" aria-hidden="true"></li>`);
  var root_211 = from_html(`<li class="preset-item svelte-19tlgp1"> </li>`);
  var root_38 = from_html(`<ul class="menu-column svelte-19tlgp1"><!> <!> <!></ul>`);
  var root_47 = from_html(`<div></div>`);
  var root_54 = from_html(`<div class="stats-section svelte-19tlgp1"><div class="stats-list svelte-19tlgp1"></div> <div class="add-group-row svelte-19tlgp1"><div class="add-group-menu-wrapper svelte-19tlgp1"><button type="button" class="add-stat-group-btn svelte-19tlgp1">+ Add Stat Group</button> <!></div></div></div>`);
  var $$css8 = {
    hash: "svelte-19tlgp1",
    code: ".stats-section.svelte-19tlgp1 {display:flex;flex-direction:column;gap:0.35rem;width:100%;min-width:0;box-sizing:border-box;}.stats-list.svelte-19tlgp1 {display:flex;flex-direction:column;gap:0.35rem;}.add-group-row.svelte-19tlgp1 {display:flex;justify-content:flex-end;margin-top:0.1rem;}.add-group-menu-wrapper.svelte-19tlgp1 {position:relative;}.add-stat-group-btn.svelte-19tlgp1 {font-family:var(--font-styled);font-size:var(--font-size-sm);line-height:var(--leading-normal);height:26px;background:#000000;border:1px solid var(--color-mod-pseudo);border-radius:0px;color:#ffffff;padding:0 8px;cursor:pointer;outline:none;transition:background 0.1s ease,\n      border-color 0.1s ease;}.add-stat-group-btn.svelte-19tlgp1:hover,\n  .add-stat-group-btn.svelte-19tlgp1:focus {border-color:#ffffff;background:#111111;}.add-group-dropdown.svelte-19tlgp1 {position:absolute;bottom:100%;right:0;margin-bottom:2px;max-width:calc(100cqw - 1rem);max-height:280px;background:#000000;border:1px solid #ffffff;border-radius:0px;padding:1px 0;z-index:1000;box-shadow:0 8px 24px rgba(0, 0, 0, 0.85);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#555555 #000000;box-sizing:border-box;display:flex;flex-direction:row;align-items:flex-start;}.add-group-dropdown.drop-down.svelte-19tlgp1 {bottom:auto;top:100%;margin:2px 0 0 0;}.add-group-dropdown.placing.svelte-19tlgp1 {visibility:hidden;}.menu-column.svelte-19tlgp1 {list-style:none;margin:0;padding:0;flex:1 1 0;min-width:0;}.add-group-dropdown.svelte-19tlgp1 li:where(.svelte-19tlgp1) {font-family:var(--font-styled);font-size:var(--font-size-sm);line-height:var(--leading-normal);padding:1px 4px;cursor:pointer;color:var(--color-tier-neutral);background:#000000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.add-group-dropdown.svelte-19tlgp1 li:where(.svelte-19tlgp1):hover {background:#545454;color:#ffffff;}.add-group-dropdown.svelte-19tlgp1 li.divider:where(.svelte-19tlgp1) {height:2px;margin:3px 0;padding:0 !important;background:#777777 !important;cursor:default;pointer-events:none;}.add-group-dropdown.svelte-19tlgp1 li.preset-item:where(.svelte-19tlgp1) {color:#d3d3d3;}"
  };
  function StatGroupsSection($$anchor, $$props) {
    push($$props, false);
    append_styles2($$anchor, $$css8);
    const $statGroupPresetsStore = () => store_get(statGroupPresetsStore, "$statGroupPresetsStore", $$stores);
    const [$$stores, $$cleanup] = setup_stores();
    const availableStatGroupOptions = mutable_source();
    const visiblePresets = mutable_source();
    const totalMenuEntries = mutable_source();
    const targetColumns = mutable_source();
    const menuColumnsData = mutable_source();
    let statGroups = prop($$props, "statGroups", 28, () => []);
    let currentStatCatalog = prop($$props, "currentStatCatalog", 24, () => []);
    let realm = prop($$props, "realm", 8, "poe");
    let isAddGroupMenuOpen = prop($$props, "isAddGroupMenuOpen", 12, false);
    let dropUp = prop($$props, "dropUp", 8, "auto");
    let showPresets = prop($$props, "showPresets", 8, true);
    let showToggle = prop($$props, "showToggle", 8, true);
    const STAT_GROUP_OPTIONS = [
      { id: "and", label: "And" },
      { id: "not", label: "Not" },
      { id: "if", label: "If" },
      { id: "count", label: "Count" },
      { id: "weight", label: "Weighted Sum" },
      { id: "weight2", label: "Weighted Sum 2" },
      { id: "crucible", label: "Crucible Passive Tree" },
      { id: "mercenary", label: "Mercenary" }
    ];
    const isPoe1Only = (t) => t === "crucible" || t === "mercenary";
    onMount(() => {
      if (showPresets()) void ensureStatGroupPresets();
    });
    const ROWS_PER_COLUMN = 8;
    const COLUMN_WIDTH_PX = 190;
    function buildMenuColumns(official, presets, cols) {
      const total = official.length + presets.length;
      const rows = Math.max(Math.ceil(total / cols), official.length, 1);
      const firstTake = Math.max(0, rows - official.length);
      const result = [{ official, presets: presets.slice(0, firstTake) }];
      for (let i = firstTake; i < presets.length; i += rows) {
        result.push({ official: [], presets: presets.slice(i, i + rows) });
      }
      return result;
    }
    let wrapperEl = mutable_source();
    let menuEl = mutable_source();
    let placeUp = mutable_source(false);
    let placed = mutable_source(false);
    let menuMaxHeight = mutable_source(280);
    async function placeMenu() {
      set(placed, false);
      await tick();
      if (!get(wrapperEl) || !get(menuEl)) return;
      if (dropUp() !== "auto") {
        set(placeUp, dropUp());
        set(menuMaxHeight, 280);
        set(placed, true);
        return;
      }
      const btn = get(wrapperEl).getBoundingClientRect();
      const scroller = get(wrapperEl).closest(".scroll-area");
      const sr = scroller?.getBoundingClientRect();
      const bottomEdge = Math.min(window.innerHeight, sr ? sr.bottom : Infinity);
      const topEdge = Math.max(0, sr ? sr.top : 0);
      const spaceBelow = bottomEdge - btn.bottom - 6;
      const spaceAbove = btn.top - topEdge - 6;
      const needed = Math.min(get(menuEl).scrollHeight + 4, 280);
      set(placeUp, needed > spaceBelow && spaceAbove > spaceBelow);
      set(menuMaxHeight, Math.max(80, Math.min(280, get(placeUp) ? spaceAbove : spaceBelow)));
      set(placed, true);
    }
    const dispatch = createEventDispatcher();
    function injectPreset(preset) {
      const byId = /* @__PURE__ */ new Map();
      for (const g of currentStatCatalog()) {
        for (const e of g.entries || []) {
          byId.set(e.id, { ...e, groupLabel: g.label || g.id });
        }
      }
      const stamp = Date.now();
      const added = preset.groups.filter((g) => !(realm() === "poe2" && isPoe1Only(g.type))).map((g, i) => ({
        id: `stat_group_${stamp}_${i}`,
        type: g.type,
        collapsed: false,
        value: g.value ? { ...g.value } : void 0,
        filters: g.filters.map((f) => {
          const entry = byId.get(f.id);
          return {
            id: f.id,
            statEntry: entry,
            groupLabel: entry?.groupLabel,
            value: { ...f.value || {} },
            disabled: false,
            outOfRealm: !entry
          };
        })
      }));
      if (added.length === 0) return;
      statGroups([...trimTrailingEmptyGroup(statGroups()), ...added]);
    }
    function addStatToGroup(groupIndex, stat) {
      statGroups(
        statGroups()[groupIndex].filters = [
          ...statGroups()[groupIndex].filters,
          {
            id: stat.id,
            statEntry: stat,
            groupLabel: stat.groupLabel || stat.type,
            value: {},
            disabled: false,
            outOfRealm: false
          }
        ],
        true
      );
      statGroups([...statGroups()]);
    }
    function updateStatValueInGroup(groupIndex, statIndex, val) {
      statGroups(statGroups()[groupIndex].filters[statIndex].value = val, true);
      statGroups([...statGroups()]);
    }
    function toggleStatDisabledInGroup(groupIndex, statIndex) {
      const current = Boolean(statGroups()[groupIndex].filters[statIndex].disabled);
      statGroups(
        statGroups()[groupIndex].filters[statIndex] = {
          ...statGroups()[groupIndex].filters[statIndex],
          disabled: !current
        },
        true
      );
      statGroups([...statGroups()]);
    }
    function updateStatEntryInGroup(groupIndex, statIndex, newStat) {
      const prev = statGroups()[groupIndex].filters[statIndex];
      const prevHasOptions = Boolean(prev?.statEntry?.option?.options?.length);
      const nextHasOptions = Boolean(newStat?.option?.options?.length);
      statGroups(
        statGroups()[groupIndex].filters[statIndex] = {
          ...prev,
          id: newStat.id,
          statEntry: newStat,
          groupLabel: newStat.groupLabel || newStat.type,
          value: prevHasOptions !== nextHasOptions ? {} : { ...prev?.value || {} },
          disabled: false,
          outOfRealm: false
        },
        true
      );
      statGroups([...statGroups()]);
    }
    function removeStatFromGroup(groupIndex, statIndex) {
      statGroups(statGroups()[groupIndex].filters = statGroups()[groupIndex].filters.filter((_, i) => i !== statIndex), true);
      statGroups([...statGroups()]);
    }
    legacy_pre_effect(() => deep_read_state(realm()), () => {
      set(availableStatGroupOptions, STAT_GROUP_OPTIONS.filter((opt) => !(realm() === "poe2" && isPoe1Only(opt.id))));
    });
    legacy_pre_effect(
      () => (deep_read_state(showPresets()), $statGroupPresetsStore(), deep_read_state(realm())),
      () => {
        set(visiblePresets, showPresets() ? $statGroupPresetsStore().filter((p) => p.game === "any" || p.game === realm()) : []);
      }
    );
    legacy_pre_effect(() => (get(availableStatGroupOptions), get(visiblePresets)), () => {
      set(totalMenuEntries, get(availableStatGroupOptions).length + get(visiblePresets).length);
    });
    legacy_pre_effect(() => get(totalMenuEntries), () => {
      set(targetColumns, Math.max(1, Math.floor(get(totalMenuEntries) / ROWS_PER_COLUMN)));
    });
    legacy_pre_effect(
      () => (get(availableStatGroupOptions), get(visiblePresets), get(targetColumns)),
      () => {
        set(menuColumnsData, buildMenuColumns(get(availableStatGroupOptions), get(visiblePresets), get(targetColumns)));
      }
    );
    legacy_pre_effect(() => deep_read_state(isAddGroupMenuOpen()), () => {
      if (isAddGroupMenuOpen()) {
        void placeMenu();
      } else {
        set(placed, false);
      }
    });
    legacy_pre_effect_reset();
    init();
    var div = root_54();
    var div_1 = child(div);
    each(div_1, 7, statGroups, (group) => group.id, ($$anchor2, group, gIndex) => {
      var fragment = comment();
      var node = first_child(fragment);
      {
        var consequent = ($$anchor3) => {
          StatGroupUI($$anchor3, {
            get group() {
              return get(group);
            },
            get showToggle() {
              return showToggle();
            },
            get statCatalog() {
              return currentStatCatalog();
            },
            canDelete: true,
            $$events: {
              toggleCollapse: () => {
                statGroups(statGroups()[get(gIndex)].collapsed = !statGroups()[get(gIndex)].collapsed, true);
                statGroups([...statGroups()]);
              },
              changeType: (e) => {
                statGroups(statGroups()[get(gIndex)].type = e.detail, true);
                statGroups([...statGroups()]);
              },
              changeValue: (e) => {
                statGroups(statGroups()[get(gIndex)].value = e.detail, true);
                statGroups([...statGroups()]);
              },
              addStat: (e) => addStatToGroup(get(gIndex), e.detail),
              updateStatValue: (e) => updateStatValueInGroup(get(gIndex), e.detail.index, e.detail.value),
              toggleStatDisabled: (e) => toggleStatDisabledInGroup(get(gIndex), e.detail),
              updateStatEntry: (e) => updateStatEntryInGroup(get(gIndex), e.detail.index, e.detail.stat),
              removeStat: (e) => removeStatFromGroup(get(gIndex), e.detail),
              deleteGroup: () => dispatch("deleteGroup", get(group).id)
            }
          });
        };
        var d = user_derived(() => (deep_read_state(realm()), get(group), untrack(() => !(realm() === "poe2" && isPoe1Only(get(group).type)))));
        if_block(node, ($$render) => {
          if (get(d)) $$render(consequent);
        });
      }
      append($$anchor2, fragment);
    });
    reset(div_1);
    var div_2 = sibling(div_1, 2);
    var div_3 = child(div_2);
    var button = child(div_3);
    var node_1 = sibling(button, 2);
    {
      var consequent_2 = ($$anchor2) => {
        var div_4 = root_47();
        let classes;
        each(div_4, 5, () => get(menuColumnsData), index, ($$anchor3, col, cIndex) => {
          var ul = root_38();
          var node_2 = child(ul);
          each(node_2, 1, () => (get(col), untrack(() => get(col).official)), index, ($$anchor4, opt) => {
            var li = root14();
            var text2 = only_child(li, true);
            template_effect(() => set_text(text2, (get(opt), untrack(() => get(opt).label))));
            event("click", li, () => {
              dispatch("addGroup", get(opt).id);
              isAddGroupMenuOpen(false);
            });
            append($$anchor4, li);
          });
          var node_3 = sibling(node_2, 2);
          {
            var consequent_1 = ($$anchor4) => {
              var li_1 = root_113();
              append($$anchor4, li_1);
            };
            if_block(node_3, ($$render) => {
              if (cIndex, get(col), untrack(() => cIndex === 0 && get(col).official.length > 0 && get(col).presets.length > 0)) $$render(consequent_1);
            });
          }
          var node_4 = sibling(node_3, 2);
          each(node_4, 1, () => (get(col), untrack(() => get(col).presets)), (preset) => preset.id, ($$anchor4, preset) => {
            var li_2 = root_211();
            var text_1 = only_child(li_2, true);
            template_effect(() => set_text(text_1, (get(preset), untrack(() => get(preset).name || "Untitled"))));
            event("click", li_2, () => {
              injectPreset(get(preset));
              isAddGroupMenuOpen(false);
            });
            append($$anchor4, li_2);
          });
          reset(ul);
          append($$anchor3, ul);
        });
        reset(div_4);
        bind_this(div_4, ($$value) => set(menuEl, $$value), () => get(menuEl));
        template_effect(() => {
          classes = set_class(div_4, 1, "dropdown add-group-dropdown svelte-19tlgp1", null, classes, { "drop-down": !get(placeUp), placing: !get(placed) });
          set_style(div_4, `--col-w: 190px; width: ${(get(menuColumnsData), untrack(() => get(menuColumnsData).length * COLUMN_WIDTH_PX)) ?? ""}px; max-height: ${get(menuMaxHeight) ?? ""}px;`);
        });
        event("wheel", div_4, stopPropagation(function($$arg) {
          bubble_event.call(this, $$props, $$arg);
        }));
        append($$anchor2, div_4);
      };
      if_block(node_1, ($$render) => {
        if (isAddGroupMenuOpen()) $$render(consequent_2);
      });
    }
    reset(div_3);
    bind_this(div_3, ($$value) => set(wrapperEl, $$value), () => get(wrapperEl));
    reset(div_2);
    reset(div);
    event("click", button, () => isAddGroupMenuOpen(!isAddGroupMenuOpen()));
    append($$anchor, div);
    pop();
    $$cleanup();
  }

  // lib/trade/statCatalog.ts
  var asArray = (v) => Array.isArray(v) ? v : Array.isArray(v?.result) ? v.result : [];
  function buildCatalog(poeRaw, poe2Raw, game2) {
    const poe = asArray(poeRaw);
    const poe2 = asArray(poe2Raw);
    const realms = /* @__PURE__ */ new Map();
    const mark = (groups, r) => {
      for (const g of groups)
        for (const e of g.entries ?? []) {
          const set2 = realms.get(e.id);
          if (set2) set2.add(r);
          else realms.set(e.id, /* @__PURE__ */ new Set([r]));
        }
    };
    mark(poe, "poe");
    mark(poe2, "poe2");
    const sources = game2 === "poe" ? [poe] : game2 === "poe2" ? [poe2] : [poe2, poe];
    const out = /* @__PURE__ */ new Map();
    const seen = /* @__PURE__ */ new Set();
    for (const groups of sources) {
      for (const g of groups) {
        let target = out.get(g.id);
        if (!target) {
          target = { ...g, entries: [] };
          out.set(g.id, target);
        }
        for (const e of g.entries ?? []) {
          if (seen.has(e.id)) continue;
          seen.add(e.id);
          target.entries.push({
            ...e,
            realms: [...realms.get(e.id) ?? []]
          });
        }
      }
    }
    return [...out.values()];
  }
  function buildStatLookup(poeRaw, poe2Raw) {
    const map = /* @__PURE__ */ new Map();
    for (const g of buildCatalog(poeRaw, poe2Raw, "any"))
      for (const e of g.entries ?? [])
        map.set(e.id, { ...e, groupLabel: g.label || g.id });
    return map;
  }

  // lib/settings/statgroups/PresetBody.svelte
  var root_114 = from_html(`<div><!></div>`);
  function PresetBody($$anchor, $$props) {
    push($$props, false);
    const $statsPoe = () => store_get(statsPoe, "$statsPoe", $$stores);
    const $statsPoe2 = () => store_get(statsPoe2, "$statsPoe2", $$stores);
    const [$$stores, $$cleanup] = setup_stores();
    const catalog = mutable_source();
    const uiRealm = mutable_source();
    onMount(() => {
      const root17 = Lens.settingsRoot;
      root17.addEventListener("click", onWindowClick);
      return () => root17.removeEventListener("click", onWindowClick);
    });
    let initialGroups = prop($$props, "initialGroups", 24, () => []);
    let game2 = prop($$props, "game", 8, "any");
    let onchange = prop($$props, "onchange", 8);
    const lookup = buildStatLookup(get2(statsPoe), get2(statsPoe2));
    function hydrate2(groups) {
      return groups.map((g) => ({
        id: g.id,
        type: g.type,
        collapsed: false,
        value: g.value ? { ...g.value } : void 0,
        filters: g.filters.map((f) => {
          const entry = lookup.get(f.id);
          return {
            id: f.id,
            // Fall back to the saved text if the stat no longer exists in either game
            statEntry: entry ?? { id: f.id, text: f.text || f.id, type: "stat" },
            groupLabel: entry?.groupLabel,
            value: { ...f.value || {} },
            disabled: false
          };
        })
      }));
    }
    function serialize(groups) {
      return groups.map((g) => ({
        id: g.id,
        type: g.type,
        ...g.value && Object.keys(g.value).length ? { value: { ...g.value } } : {},
        filters: (g.filters || []).map((f) => ({
          id: f.id,
          text: f.statEntry?.text ?? f.id,
          value: { ...f.value || {} }
        }))
      }));
    }
    let statGroups = mutable_source(hydrate2(initialGroups()));
    let lastJson = mutable_source(JSON.stringify(serialize(get(statGroups))));
    let isAddGroupMenuOpen = mutable_source(false);
    let bodyEl = mutable_source();
    function onWindowClick(e) {
      const t = e.target;
      if (!(get(bodyEl)?.contains(t) && t.closest(".add-group-menu-wrapper"))) {
        set(isAddGroupMenuOpen, false);
      }
    }
    legacy_pre_effect(
      () => (buildCatalog, $statsPoe(), $statsPoe2(), deep_read_state(game2())),
      () => {
        set(catalog, buildCatalog($statsPoe(), $statsPoe2(), game2()));
      }
    );
    legacy_pre_effect(() => deep_read_state(game2()), () => {
      set(uiRealm, game2() === "poe2" ? "poe2" : "poe");
    });
    legacy_pre_effect(
      () => (get(statGroups), get(lastJson), deep_read_state(onchange())),
      () => {
        const next2 = serialize(get(statGroups));
        const json = JSON.stringify(next2);
        if (json !== get(lastJson)) {
          set(lastJson, json);
          onchange()(next2);
        }
      }
    );
    legacy_pre_effect_reset();
    init();
    var div = root_114();
    var node = child(div);
    StatGroupsSection(node, {
      get currentStatCatalog() {
        return get(catalog);
      },
      get realm() {
        return get(uiRealm);
      },
      showPresets: false,
      showToggle: false,
      get statGroups() {
        return get(statGroups);
      },
      set statGroups($$value) {
        set(statGroups, $$value);
      },
      get isAddGroupMenuOpen() {
        return get(isAddGroupMenuOpen);
      },
      set isAddGroupMenuOpen($$value) {
        set(isAddGroupMenuOpen, $$value);
      },
      $$events: {
        deleteGroup: (e) => {
          set(statGroups, get(statGroups).filter((g) => g.id !== e.detail));
        },
        addGroup: (e) => {
          set(statGroups, [
            ...trimTrailingEmptyGroup(get(statGroups)),
            {
              id: `stat_group_${Date.now()}`,
              type: e.detail,
              collapsed: false,
              filters: []
            }
          ]);
        }
      },
      $$legacy: true
    });
    reset(div);
    bind_this(div, ($$value) => set(bodyEl, $$value), () => get(bodyEl));
    append($$anchor, div);
    pop();
    $$cleanup();
  }

  // lib/settings/statgroups/PresetCard.svelte
  var root15 = from_html(`<option> </option>`);
  var root_115 = from_html(`<input class="sp-name-input svelte-1gdeg1g" placeholder="Preset name"/>  <select class="sp-game svelte-1gdeg1g" title="Which game's stats can be added"></select>`, 1);
  var root_212 = from_html(`<img class="sp-logo svelte-1gdeg1g" width="16" height="16"/>`);
  var root_39 = from_html(`<!> <span class="sp-name svelte-1gdeg1g"> </span> <span class="sp-meta svelte-1gdeg1g"> </span>`, 1);
  var root_48 = from_html(`<div class="sp-body svelte-1gdeg1g"><!></div>`);
  var root_55 = from_html(`<div><div class="sp-head svelte-1gdeg1g" role="button" tabindex="0"><span class="sp-chev svelte-1gdeg1g"> </span> <!> <span class="sp-actions svelte-1gdeg1g"><button type="button" class="sp-icon svelte-1gdeg1g" title="Move up" aria-label="Move preset up">\u25B2</button> <button type="button" class="sp-icon svelte-1gdeg1g" title="Move down" aria-label="Move preset down">\u25BC</button> <button type="button" title="Delete preset" aria-label="Delete preset"> </button></span></div> <!></div>`);
  var $$css9 = {
    hash: "svelte-1gdeg1g",
    code: ".sp-card.svelte-1gdeg1g {background:#050505;border:1px solid #555555;border-left:3px solid #555555;transition:border-color 0.1s ease,\n      background 0.1s ease;}.sp-card.svelte-1gdeg1g:hover,\n  .sp-card.open.svelte-1gdeg1g {border-color:#ffffff;}.sp-head.svelte-1gdeg1g {display:flex;align-items:center;gap:8px;height:34px;padding:0 6px 0 8px;cursor:pointer;user-select:none;font-size:13px;}.sp-head.svelte-1gdeg1g:hover {background:#0d0d0d;}.sp-head.svelte-1gdeg1g:focus-visible {outline:1px solid #ffffff;outline-offset:-2px;}.sp-card.open.svelte-1gdeg1g .sp-head:where(.svelte-1gdeg1g) {background:#0a0a0a;border-bottom:1px solid #333333;}.sp-chev.svelte-1gdeg1g {width:14px;flex-shrink:0;text-align:center;color:#888888;font-size:11px;}.sp-head.svelte-1gdeg1g:hover .sp-chev:where(.svelte-1gdeg1g) {color:#ffffff;}.sp-logo.svelte-1gdeg1g {flex-shrink:0;width:16px;height:16px;object-fit:contain;}.sp-name.svelte-1gdeg1g {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:bold;color:#ffffff;}.sp-meta.svelte-1gdeg1g {flex-shrink:0;color:#777777;font-size:11px;white-space:nowrap;}.sp-name-input.svelte-1gdeg1g,\n  .sp-game.svelte-1gdeg1g {height:24px;padding:0 6px;background:#000000;color:#ffffff;border:1px solid #7f7f7f;border-radius:0;font-size:12px;outline:none;min-width:0;}.sp-name-input.svelte-1gdeg1g {flex:0 1 260px;font-weight:bold;}.sp-game.svelte-1gdeg1g {flex:0 0 auto;cursor:pointer;}.sp-name-input.svelte-1gdeg1g:hover,\n  .sp-name-input.svelte-1gdeg1g:focus,\n  .sp-game.svelte-1gdeg1g:hover,\n  .sp-game.svelte-1gdeg1g:focus {border-color:#ffffff;}.sp-actions.svelte-1gdeg1g {display:flex;align-items:center;gap:1px;margin-left:auto;flex-shrink:0;}.sp-icon.svelte-1gdeg1g {height:22px;min-width:22px;padding:0 4px;background:transparent;border:none;color:#777777;font-size:11px;line-height:1;cursor:pointer;}.sp-icon.svelte-1gdeg1g:hover:not(:disabled) {color:#ffffff;}.sp-icon.svelte-1gdeg1g:disabled {opacity:0.25;cursor:default;}.sp-icon.danger.svelte-1gdeg1g:hover,\n  .sp-icon.danger.armed.svelte-1gdeg1g {color:#ff4444;}\n\n  /* Content sits directly under the header, no indent */.sp-body.svelte-1gdeg1g {padding:8px;background:#000000;}"
  };
  function PresetCard($$anchor, $$props) {
    push($$props, true);
    append_styles2($$anchor, $$css9);
    const GAMES = [
      { id: "any", label: "Any game" },
      { id: "poe", label: "PoE 1" },
      { id: "poe2", label: "PoE 2" }
    ];
    let armed = state(false);
    let rootEl = state(void 0);
    const groupCount = user_derived(() => $$props.preset.groups.length);
    const statCount = user_derived(() => $$props.preset.groups.reduce((n, g) => n + (g.filters?.length ?? 0), 0));
    const logoSrc = user_derived(() => $$props.preset.game === "poe" ? Lens.gameImages.pc : $$props.preset.game === "poe2" ? Lens.gameImages.poe2 : null);
    const logoAlt = user_derived(() => $$props.preset.game === "poe2" ? "PoE 2" : "PoE 1");
    user_effect(() => {
      if ($$props.open && get(rootEl)) {
        tick().then(() => get(rootEl)?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
      }
    });
    function focusSel(el, shouldFocus) {
      if (shouldFocus) {
        el.focus();
        el.select();
      }
    }
    function patch(fn) {
      updatePresets((d) => {
        const p = d.find((x) => x.id === $$props.preset.id);
        if (p) fn(p);
      });
    }
    function rename(e) {
      const name = e.currentTarget.value.trim() || "Untitled";
      if (name !== $$props.preset.name) patch((p) => p.name = name);
    }
    function nameKeys(e) {
      e.stopPropagation();
      if (e.key === "Enter") e.currentTarget.blur();
    }
    function setGame(e) {
      const game2 = e.currentTarget.value;
      patch((p) => p.game = game2);
    }
    function saveGroups(groups) {
      patch((p) => p.groups = groups);
    }
    function remove(e) {
      e.stopPropagation();
      if (!get(armed)) {
        set(armed, true);
        setTimeout(() => set(armed, false), 2500);
        return;
      }
      updatePresets((d) => {
        const i = d.findIndex((x) => x.id === $$props.preset.id);
        if (i >= 0) d.splice(i, 1);
      });
    }
    function move2(e, delta) {
      e.stopPropagation();
      $$props.onmove(delta);
    }
    function headKey(e) {
      if (e.target !== e.currentTarget) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        $$props.ontoggle();
      }
    }
    const stop = (e) => e.stopPropagation();
    var div = root_55();
    let classes;
    var div_1 = child(div);
    var span = child(div_1);
    var text2 = only_child(span, true);
    var node = sibling(span, 2);
    {
      var consequent = ($$anchor2) => {
        var fragment = root_115();
        var input = first_child(fragment);
        remove_input_defaults(input);
        action(input, ($$node, $$action_arg) => focusSel?.($$node, $$action_arg), () => $$props.fresh);
        var select = sibling(input, 2);
        each(select, 21, () => GAMES, index, ($$anchor3, g) => {
          var option = root15();
          var text_1 = only_child(option, true);
          var option_value = {};
          template_effect(() => {
            set_text(text_1, get(g).label);
            if (option_value !== (option_value = get(g).id)) {
              option.value = (option.__value = option_value) ?? "";
            }
          });
          append($$anchor3, option);
        });
        reset(select);
        var select_value;
        init_select(select);
        template_effect(() => {
          set_value(input, $$props.preset.name);
          if (select_value !== (select_value = $$props.preset.game)) {
            select.value = (select.__value = select_value) ?? "", select_option(select, select_value);
          }
        });
        delegated("click", input, stop);
        delegated("change", input, rename);
        delegated("keydown", input, nameKeys);
        delegated("click", select, stop);
        delegated("keydown", select, stop);
        delegated("change", select, setGame);
        append($$anchor2, fragment);
      };
      var alternate = ($$anchor2) => {
        var fragment_1 = root_39();
        var node_1 = first_child(fragment_1);
        {
          var consequent_1 = ($$anchor3) => {
            var img = root_212();
            template_effect(() => {
              set_attribute2(img, "src", get(logoSrc));
              set_attribute2(img, "alt", get(logoAlt));
              set_attribute2(img, "title", get(logoAlt));
            });
            event("error", img, (e) => e.currentTarget.style.display = "none");
            replay_events(img);
            append($$anchor3, img);
          };
          if_block(node_1, ($$render) => {
            if (get(logoSrc)) $$render(consequent_1);
          });
        }
        var span_1 = sibling(node_1, 2);
        var text_2 = only_child(span_1, true);
        var span_2 = sibling(span_1, 2);
        var text_3 = only_child(span_2);
        template_effect(() => {
          set_text(text_2, $$props.preset.name || "Untitled");
          set_text(text_3, `${get(groupCount) ?? ""} group${get(groupCount) === 1 ? "" : "s"} \xB7 ${get(statCount) ?? ""} stat${get(statCount) === 1 ? "" : "s"}`);
        });
        append($$anchor2, fragment_1);
      };
      if_block(node, ($$render) => {
        if ($$props.open) $$render(consequent);
        else $$render(alternate, -1);
      });
    }
    var span_3 = sibling(node, 2);
    var button = child(span_3);
    var button_1 = sibling(button, 2);
    var button_2 = sibling(button_1, 2);
    let classes_1;
    var text_4 = only_child(button_2, true);
    reset(span_3);
    reset(div_1);
    var node_2 = sibling(div_1, 2);
    {
      var consequent_2 = ($$anchor2) => {
        var div_2 = root_48();
        var node_3 = child(div_2);
        PresetBody(node_3, {
          get initialGroups() {
            return $$props.preset.groups;
          },
          get game() {
            return $$props.preset.game;
          },
          onchange: saveGroups
        });
        reset(div_2);
        append($$anchor2, div_2);
      };
      if_block(node_2, ($$render) => {
        if ($$props.open) $$render(consequent_2);
      });
    }
    reset(div);
    bind_this(div, ($$value) => set(rootEl, $$value), () => get(rootEl));
    template_effect(() => {
      classes = set_class(div, 1, "sp-card svelte-1gdeg1g", null, classes, { open: $$props.open });
      set_attribute2(div_1, "aria-expanded", $$props.open);
      set_text(text2, $$props.open ? "\u25BE" : "\u25B8");
      set_property(button, "disabled", !$$props.canMoveUp);
      set_property(button_1, "disabled", !$$props.canMoveDown);
      classes_1 = set_class(button_2, 1, "sp-icon danger svelte-1gdeg1g", null, classes_1, { armed: get(armed) });
      set_text(text_4, get(armed) ? "Sure?" : "\u2715");
    });
    delegated("click", div_1, function(...$$args) {
      $$props.ontoggle?.apply(this, $$args);
    });
    delegated("keydown", div_1, headKey);
    delegated("click", button, (e) => move2(e, -1));
    delegated("click", button_1, (e) => move2(e, 1));
    delegated("click", button_2, remove);
    append($$anchor, div);
    pop();
  }
  delegate(["click", "keydown", "change"]);

  // lib/settings/StatGroupsTab.svelte
  var root16 = from_html(`<div class="st-error"> </div>`);
  var root_116 = from_html(`<div class="st-empty">No presets yet. A preset is a named set of stat groups you can insert from
      the \u201C+ Add Stat Group\u201D menu in the filter form.</div>`);
  var root_213 = from_html(`<div class="tn-list"><!> <!> <!> <div class="add-row"><button type="button" class="add-btn">+ Add Preset</button></div></div>`);
  function StatGroupsTab($$anchor, $$props) {
    push($$props, true);
    const $statGroupPresetsError = () => store_get(statGroupPresetsError, "$statGroupPresetsError", $$stores);
    const $statGroupPresetsStore = () => store_get(statGroupPresetsStore, "$statGroupPresetsStore", $$stores);
    const [$$stores, $$cleanup] = setup_stores();
    let openId = state(null);
    let freshId = state(null);
    onMount(() => {
      void loadStatGroupPresets();
    });
    onDestroy(() => {
      void flushStatGroupPresets();
    });
    function add() {
      const p = createPreset();
      updatePresets((d) => d.push(p));
      set(openId, p.id, true);
      set(freshId, p.id, true);
    }
    function toggle(id) {
      set(freshId, null);
      set(openId, get(openId) === id ? null : id, true);
    }
    function move2(id, delta) {
      updatePresets((d) => {
        const i = d.findIndex((x) => x.id === id);
        const j = i + delta;
        if (i < 0 || j < 0 || j >= d.length) return;
        const [item] = d.splice(i, 1);
        d.splice(j, 0, item);
      });
    }
    var div = root_213();
    var node = child(div);
    {
      var consequent = ($$anchor2) => {
        var div_1 = root16();
        var text2 = only_child(div_1, true);
        template_effect(() => set_text(text2, $statGroupPresetsError()));
        append($$anchor2, div_1);
      };
      if_block(node, ($$render) => {
        if ($statGroupPresetsError()) $$render(consequent);
      });
    }
    var node_1 = sibling(node, 2);
    each(node_1, 3, $statGroupPresetsStore, (preset) => preset.id, ($$anchor2, preset, i) => {
      {
        let $0 = user_derived(() => get(openId) === get(preset).id);
        let $1 = user_derived(() => get(freshId) === get(preset).id);
        let $2 = user_derived(() => get(i) > 0);
        let $3 = user_derived(() => get(i) < $statGroupPresetsStore().length - 1);
        PresetCard($$anchor2, {
          get preset() {
            return get(preset);
          },
          get open() {
            return get($0);
          },
          get fresh() {
            return get($1);
          },
          get canMoveUp() {
            return get($2);
          },
          get canMoveDown() {
            return get($3);
          },
          ontoggle: () => toggle(get(preset).id),
          onmove: (delta) => move2(get(preset).id, delta)
        });
      }
    });
    var node_2 = sibling(node_1, 2);
    {
      var consequent_1 = ($$anchor2) => {
        var div_2 = root_116();
        append($$anchor2, div_2);
      };
      if_block(node_2, ($$render) => {
        if ($statGroupPresetsStore().length === 0) $$render(consequent_1);
      });
    }
    var div_3 = sibling(node_2, 2);
    var button = only_child(div_3);
    reset(div);
    delegated("click", button, add);
    append($$anchor, div);
    pop();
    $$cleanup();
  }
  delegate(["click"]);

  // lib/trade/components/item/categorySymbols.ts
  var categorySymbols_exports = {};
  __export(categorySymbols_exports, {
    getCategorySymbols: () => getCategorySymbols,
    getModSymbolByFilterID: () => getModSymbolByFilterID,
    getModSymbolByName: () => getModSymbolByName
  });

  // lib/trade/components/item/stats/modNameMaps.ts
  var POE1_MOD_NAME_TO_KEY_BY_LANG = {
    EN: {
      // shaper
      "the shaper's": "shaper",
      "elevated shaper's": "shaper",
      "of shaping": "shaper",
      "of elevated shaping": "shaper",
      // elder
      "the elder's": "elder",
      "elevated elder's": "elder",
      "of the elder": "elder",
      "of the elevated elder": "elder",
      // crusader
      "crusader's": "crusader",
      "elevated crusader's": "crusader",
      "of the crusade": "crusader",
      "of the elevated crusade": "crusader",
      // redeemer
      "redeemer's": "redeemer",
      "elevated redeemer's": "redeemer",
      "of redemption": "redeemer",
      "of elevated redemption": "redeemer",
      // hunter
      "hunter's": "hunter",
      "elevated hunter's": "hunter",
      "of the hunt": "hunter",
      "of the elevated hunt": "hunter",
      // warlord
      "warlord's": "warlord",
      "elevated warlord's": "warlord",
      "of the conquest": "warlord",
      "of the elevated conquest": "warlord",
      // delve
      subterranean: "delve",
      "of the underground": "delve",
      // incursion
      "guatelitzi's": "incursion",
      "of tacati": "incursion",
      // veiled
      chosen: "veiled",
      "of the order": "veiled",
      // infamous
      "of infamy": "infamous",
      // hunted
      "of haunting": "hunted",
      // recombinator
      "of the sentinel": "recombinator",
      // essence
      "of the essence": "essence",
      "xoph's": "mrasping_mail",
      "of xoph": "mrasping_mail",
      "tul's": "mrasping_mail",
      "of tul": "mrasping_mail",
      "esh's": "mrasping_mail",
      "of esh": "mrasping_mail",
      "uul-netol's": "mrasping_mail",
      "of uul-netol": "mrasping_mail",
      "chayula's": "mrasping_mail",
      "of chayula": "mrasping_mail"
    },
    FR: {},
    DE: {},
    JP: {},
    BR: {},
    RU: {},
    ES: {},
    TH: {}
  };
  var POE2_MOD_NAME_TO_KEY_BY_LANG = {
    EN: {
      // otherworldly
      "tul's": "otherworldly",
      "uul-netol's": "otherworldly",
      "of xoph": "otherworldly",
      "of esh": "otherworldly",
      "of amplification": "otherworldly",
      // abyss
      "amanamu's": "abyss",
      "kurgal's": "abyss",
      "ulaman's": "abyss",
      "of amanamu": "abyss",
      "of kurgal": "abyss",
      "of ulaman": "abyss",
      abyssal: "abyss",
      // "of consumption": "abyss",  // map desecrated that could be overlapping with other mods
      // "of cycling": "abyss",
      // "of deceleration": "abyss",
      // "of retribution": "abyss",
      // "of siphoning": "abyss",
      // "of union": "abyss",
      lightless: "abyss",
      "of the abyss": "abyss",
      // kolr
      "kolr's": "kolr",
      "of the hunt": "kolr",
      // thrud
      "thrud's": "thrud",
      "of destruction": "thrud",
      // vorana
      "vorana's": "vorana",
      "of the berserker": "vorana",
      // katla
      "katla's": "katla",
      "of decay": "katla",
      // uthred
      "of chronomancy": "uthred",
      "uhtred's": "uthred",
      // medved
      "medved's": "medved",
      "of the soul": "medved",
      // bloodmarked
      "of blood": "bloodmark"
    },
    FR: {},
    DE: {},
    JP: {},
    BR: {},
    RU: {},
    ES: {},
    TH: {}
  };
  var POE2_RING_MOD_NAME_TO_KEY_BY_LANG = {
    EN: {
      // otherworldly
      "of amplification": "otherworldly",
      dedicated: "otherworldly",
      "of multitudes": "otherworldly",
      scratching: "otherworldly",
      contaminating: "otherworldly",
      "of punctuality": "otherworldly",
      "of invigoration": "otherworldly",
      "of the cabal": "otherworldly",
      "storm chaser's": "otherworldly",
      "fire breather's": "otherworldly",
      "tempest rider's": "otherworldly",
      "soul stealer's": "otherworldly",
      burdensome: "otherworldly",
      "of drenching": "otherworldly",
      "of vastness": "otherworldly",
      "of lancing": "otherworldly",
      // tree-minion
      "hustler's": "breach",
      "conniver's": "breach",
      "schemer's": "breach",
      "plotter's": "breach",
      "conspirator's": "breach",
      "exploiter's": "breach",
      "manipulator's": "breach",
      "puppeteer's": "breach",
      "of numbness": "breach",
      "of dullness": "breach",
      "of desensitisation": "breach",
      "of conditioning": "breach",
      "of acclimatisation": "breach",
      "of adaptation": "breach",
      "of guidance": "breach",
      "of direction": "breach",
      "of management": "breach",
      "of control": "breach",
      "of pricking": "breach",
      "of stinging": "breach",
      "of gouging": "breach",
      "of puncturing": "breach",
      "of lacinating": "breach",
      "of piercing": "breach",
      "of quashing": "breach",
      "of purging": "breach",
      "of elimination": "breach",
      "of devastation": "breach",
      "of eradication": "breach",
      "of extinction": "breach",
      bearing: "breach",
      bracing: "breach",
      toughening: "breach",
      reinforcing: "breach",
      bolstering: "breach",
      fortifying: "breach",
      // tree-caster
      "of excitement": "breach",
      "of joy": "breach",
      "of elation": "breach",
      "of bliss": "breach",
      "of euphoria": "breach",
      "of nirvana": "breach",
      "apprentice's": "breach",
      "adept's": "breach",
      "scholar's": "breach",
      "professor's": "breach",
      "occultist's": "breach",
      "incanter's": "breach",
      glyphic: "breach",
      runic: "breach",
      thoughtful: "breach",
      considerate: "breach",
      prudent: "breach",
      astute: "breach",
      sagacious: "breach",
      calculating: "breach",
      eager: "breach",
      enthusiastic: "breach",
      spirited: "breach",
      passionate: "breach",
      "of menace": "breach",
      "of havoc": "breach",
      "of disaster": "breach",
      "of calamity": "breach",
      "of ruin": "breach",
      "of unmaking": "breach",
      "of ire": "breach",
      "of anger": "breach",
      "of rage": "breach",
      "of fury": "breach",
      "of ferocity": "breach",
      "of destruction": "breach",
      hexing: "breach",
      condemning: "breach",
      maledicting: "breach",
      dooming: "breach",
      "of jordan": "breach",
      "of analysis": "breach",
      "of experimentation": "breach",
      "of understanding": "breach",
      "of receiving": "breach",
      "of collecting": "breach",
      "of amassing": "breach",
      "of absorbing": "breach",
      "of engulfing": "breach"
    },
    FR: {},
    DE: {},
    JP: {},
    BR: {},
    RU: {},
    ES: {},
    TH: {}
  };
  var POE2_BELT_MOD_NAME_TO_KEY_BY_LANG = {
    EN: {
      // otherworldly
      "of scattering": "otherworldly",
      "of expectation": "otherworldly",
      erupting: "otherworldly",
      glacial: "otherworldly",
      unshackling: "otherworldly",
      "of reverberation": "otherworldly",
      "of imbuing": "otherworldly",
      "of exertion": "otherworldly",
      "of unending": "otherworldly",
      "instructor's": "otherworldly",
      monstrous: "otherworldly",
      "underling's": "otherworldly",
      "of coherence": "otherworldly",
      "of ravaging": "otherworldly",
      "of binding": "otherworldly",
      // tree-minion
      "of persuasion": "breach",
      "of pressure": "breach",
      "of coercion": "breach",
      "of compulsion": "breach",
      bearing: "breach",
      bracing: "breach",
      toughening: "breach",
      reinforcing: "breach",
      bolstering: "breach",
      fortifying: "breach",
      stirring: "breach",
      rousing: "breach",
      waking: "breach",
      restless: "breach",
      "guide's": "breach",
      "lookout's": "breach",
      "watcher's": "breach",
      "sentry's": "breach",
      "shepherd's": "breach",
      "custodian's": "breach",
      "of the taskmaster": "breach",
      "of the despot": "breach",
      "of clutching": "breach",
      "of grasping": "breach",
      "of gripping": "breach",
      "of snaring": "breach",
      "of grappling": "breach",
      "of seizing": "breach",
      "of tradition": "breach",
      "of observance": "breach",
      "of the rite": "breach",
      "of ceremony": "breach",
      "of liturgy": "breach",
      "of scurrying": "breach",
      "of bustling": "breach",
      "of trampling": "breach",
      "of storming": "breach",
      "of stampeding": "breach",
      // tree-caster
      shining: "breach",
      glimmering: "breach",
      glittering: "breach",
      glowing: "breach",
      radiating: "breach",
      pulsing: "breach",
      blazing: "breach",
      dazzling: "breach",
      scintillating: "breach",
      incandescent: "breach",
      "of excitement": "breach",
      "of joy": "breach",
      "of elation": "breach",
      "of bliss": "breach",
      "of euphoria": "breach",
      "of nirvana": "breach",
      activating: "breach",
      stimulating: "breach",
      awakening: "breach",
      elevating: "breach",
      exhilarating: "breach",
      taxing: "breach",
      draining: "breach",
      exhausting: "breach",
      enervating: "breach",
      "of accumulation": "breach",
      "of proliferation": "breach",
      "of expansion": "breach",
      "of magnification": "breach",
      "of multiplication": "breach",
      "of hurrying": "breach",
      "of quickening": "breach",
      "of hastening": "breach",
      "of accelerating": "breach",
      imagninative: "breach",
      inventive: "breach",
      pioneering: "breach",
      trailblazing: "breach",
      ingenious: "breach"
    },
    FR: {},
    DE: {},
    JP: {},
    BR: {},
    RU: {},
    ES: {},
    TH: {}
  };
  var POE2_BELT_MOD_HASH_TO_KEY = {
    "stat.desecrated.stat_797289402": "otherworldly",
    "stat.crafted.stat_797289402": "otherworldly",
    "stat.explicit.stat_1014398896": "breach",
    "stat.fractured.stat_1014398896": "breach"
  };
  var RING_PROP_NAMES = /* @__PURE__ */ new Set(["ring"]);
  var BELT_PROP_NAMES = /* @__PURE__ */ new Set(["belt", "\u30D9\u30EB\u30C8"]);
  function lookupInTable(table, normalizedName, code) {
    return table[code]?.[normalizedName] ?? table.EN[normalizedName];
  }
  function resolveModKeyByName(normalizedName, isPoe2, lang, prop109, hash2) {
    const code = lang.trim().toUpperCase() || "EN";
    if (!isPoe2) {
      return lookupInTable(POE1_MOD_NAME_TO_KEY_BY_LANG, normalizedName, code);
    }
    const baseMatch = lookupInTable(
      POE2_MOD_NAME_TO_KEY_BY_LANG,
      normalizedName,
      code
    );
    if (baseMatch) return baseMatch;
    if (!prop109) return void 0;
    const prop2 = prop109.trim().toLowerCase();
    if (RING_PROP_NAMES.has(prop2)) {
      return lookupInTable(
        POE2_RING_MOD_NAME_TO_KEY_BY_LANG,
        normalizedName,
        code
      );
    }
    if (BELT_PROP_NAMES.has(prop2)) {
      const beltMatch = lookupInTable(
        POE2_BELT_MOD_NAME_TO_KEY_BY_LANG,
        normalizedName,
        code
      );
      if (beltMatch) return beltMatch;
      return hash2 ? POE2_BELT_MOD_HASH_TO_KEY[hash2.trim().toLowerCase()] : void 0;
    }
    return void 0;
  }

  // lib/trade/components/item/categorySymbols.ts
  var SYM = (name) => `/assets/icons/${name}.webp`;
  var flag = (it, k) => Boolean(it.influences?.[k]) || Boolean(it[k]);
  var POE1_SYMBOLS = [
    {
      key: "shaper",
      label: "Shaper",
      url: SYM("shaper-symbol"),
      test: (i) => flag(i, "shaper")
    },
    {
      key: "elder",
      label: "Elder",
      url: SYM("elder-symbol"),
      test: (i) => flag(i, "elder")
    },
    {
      key: "crusader",
      label: "Crusader",
      url: SYM("crusader-symbol"),
      test: (i) => flag(i, "crusader")
    },
    {
      key: "redeemer",
      label: "Redeemer",
      url: SYM("redeemer-symbol"),
      test: (i) => flag(i, "redeemer")
    },
    {
      key: "hunter",
      label: "Hunter",
      url: SYM("hunter-symbol"),
      test: (i) => flag(i, "hunter")
    },
    {
      key: "warlord",
      label: "Warlord",
      url: SYM("warlord-symbol"),
      test: (i) => flag(i, "warlord")
    },
    {
      key: "searing",
      label: "Searing Exarch",
      url: SYM("searing-symbol"),
      test: (i) => flag(i, "searing")
    },
    {
      key: "tangled",
      label: "Eater of Worlds",
      url: SYM("tangled-symbol"),
      test: (i) => flag(i, "tangled")
    },
    {
      key: "veiled",
      label: "Veiled",
      url: SYM("veiled-symbol"),
      test: (i) => Boolean(i.veiled)
    },
    {
      key: "fractured",
      label: "Fractured",
      url: SYM("fractured-symbol"),
      test: (i) => Boolean(i.fractured)
    },
    {
      key: "synthetic",
      label: "Synthesised",
      url: SYM("synthetic-symbol"),
      test: (i) => Boolean(i.synthesised)
    },
    {
      key: "replica",
      label: "Replica",
      url: SYM("experimented-symbol"),
      test: (i) => Boolean(i.replica)
    },
    {
      key: "memory",
      label: "Memory",
      url: SYM("memory-symbol"),
      test: (i) => Boolean(i.memoryItem)
    },
    {
      key: "breach",
      label: "Mutated",
      url: SYM("breach-symbol"),
      test: (i) => Boolean(i.mutated)
    },
    {
      key: "mrasping_mail",
      label: "Grasping_Mail",
      url: SYM("breach-symbol"),
      test: () => false
    },
    {
      key: "vestigial",
      label: "Vestigial",
      url: SYM("vestigial-symbol"),
      test: (i) => Boolean(i.vestigial)
    },
    {
      key: "delve",
      label: "Delve",
      url: SYM("delve"),
      test: () => false
    },
    {
      key: "incursion",
      label: "Incursion",
      url: SYM("incursion"),
      test: () => false
    },
    {
      key: "infamous",
      label: "Infamous",
      url: SYM("infamous"),
      test: () => false
    },
    {
      key: "hunted",
      label: "Hunted",
      url: SYM("hunted"),
      test: () => false
    },
    {
      key: "recombinator",
      label: "Recombinator",
      url: SYM("recombinator"),
      test: () => false
    },
    {
      key: "essence",
      label: "Essence",
      url: SYM("essence"),
      test: () => false
    },
    {
      key: "crafted",
      label: "crafted",
      url: SYM("crafted"),
      test: () => false
    },
    {
      key: "beastiary",
      label: "Beastiary",
      url: SYM("beastiary"),
      test: () => false
    },
    {
      key: "synthesis",
      label: "Synthesis",
      url: SYM("synthesis"),
      test: () => false
    },
    {
      key: "imbued",
      label: "Imbued",
      url: SYM("imbued"),
      test: () => false
    },
    {
      key: "memory-strand",
      label: "Memory Strand",
      url: SYM("memory-icon"),
      test: () => false
    },
    {
      key: "intangibility",
      label: "Intangibility",
      url: SYM("intangibility-icon"),
      test: () => false
    },
    {
      key: "agility",
      label: "agility",
      url: SYM("agility"),
      test: () => false
    },
    {
      key: "thaumaturgy",
      label: "thaumaturgy",
      url: SYM("thaumaturgy"),
      test: () => false
    },
    {
      key: "engineering",
      label: "engineering",
      url: SYM("engineering"),
      test: () => false
    },
    {
      key: "demolition",
      label: "demolition",
      url: SYM("demolition"),
      test: () => false
    },
    {
      key: "lockpicking",
      label: "lockpicking",
      url: SYM("lockpicking"),
      test: () => false
    },
    {
      key: "perception",
      label: "perception",
      url: SYM("perception"),
      test: () => false
    },
    {
      key: "traps",
      label: "traps",
      url: SYM("traps"),
      test: () => false
    },
    {
      key: "force",
      label: "force",
      url: SYM("force"),
      test: () => false
    },
    {
      key: "deception",
      label: "deception",
      url: SYM("deception"),
      test: () => false
    },
    {
      key: "ultimatum",
      label: "inscribed_ultimatum",
      url: SYM("inscribed_ultimatum"),
      test: () => false
    },
    {
      key: "sanctum",
      label: "sanctum",
      url: SYM("sanctum"),
      test: () => false
    },
    {
      key: "vaalgem",
      label: "vaalgem",
      url: SYM("vaalgem"),
      test: () => false
    },
    {
      key: "rgem",
      label: "rgem",
      url: SYM("rgem"),
      test: () => false
    },
    {
      key: "transgem",
      label: "transgem",
      url: SYM("transgem"),
      test: () => false
    }
  ];
  var POE2_SYMBOLS = [
    {
      key: "desecrated",
      label: "Desecrated",
      url: SYM("desecrated-symbol"),
      test: (i) => Boolean(i.desecrated)
    },
    {
      key: "forgemarked",
      label: "Forgemarked",
      url: SYM("forgemarked-symbol"),
      test: (i) => Boolean(i.forgemarked)
    },
    {
      key: "mutated",
      label: "Mutated",
      url: SYM("vaal-symbol"),
      test: (i) => Boolean(i.mutated)
    },
    {
      key: "thrud",
      label: "Thrud",
      url: SYM("thrud"),
      test: () => false
    },
    {
      key: "vorana",
      label: "Vorana",
      url: SYM("vorana"),
      test: () => false
    },
    {
      key: "kolr",
      label: "Kolr",
      url: SYM("kolr"),
      test: () => false
    },
    {
      key: "katla",
      label: "Katla",
      url: SYM("katla"),
      test: () => false
    },
    {
      key: "uthred",
      label: "Uhtred",
      url: SYM("uthred"),
      test: () => false
    },
    {
      key: "medved",
      label: "Medved",
      url: SYM("medved"),
      test: () => false
    },
    {
      key: "crafted",
      label: "crafted",
      url: SYM("crafted"),
      test: () => false
    },
    {
      key: "breach",
      label: "Mutated",
      url: SYM("breach-symbol"),
      test: () => false
    },
    {
      key: "otherworldly",
      label: "otherwordly",
      url: SYM("aliliath"),
      test: () => false
    },
    {
      key: "abyss",
      label: "Desecrated",
      url: SYM("desecrated-symbol"),
      test: () => false
    },
    {
      key: "inscribed_ultimatum2",
      label: "inscribed_ultimatum2",
      url: SYM("inscribed_ultimatum2"),
      test: () => false
    },
    {
      key: "barya",
      label: "barya",
      url: SYM("barya"),
      test: () => false
    },
    {
      key: "bloodmark",
      label: "bloodmark",
      url: SYM("forgemarked-symbol"),
      test: () => false
    }
  ];
  function extractStaticCategories(storeVal) {
    if (!storeVal) return [];
    if (Array.isArray(storeVal)) return storeVal;
    if (typeof storeVal === "object" && Array.isArray(storeVal.result)) {
      return storeVal.result;
    }
    return [];
  }
  function resolveStaticImageUrl(img) {
    if (!img) return null;
    if (img.startsWith("http://") || img.startsWith("https://") || img.startsWith("data:") || img.startsWith("blob:")) {
      return img;
    }
    return `https://web.poecdn.com${img.startsWith("/") ? "" : "/"}${img}`;
  }
  function buildSymbolMap(baseSymbols, staticStoreVal) {
    const map = new Map(
      baseSymbols.map(({ key: key2, label, url }) => [key2, { key: key2, label, url }])
    );
    const categories = extractStaticCategories(staticStoreVal);
    for (const category of categories) {
      if (!category?.entries) continue;
      for (const entry of category.entries) {
        if (!entry?.id) continue;
        const url = resolveStaticImageUrl(entry.image);
        if (!url) continue;
        const normalizedKey = entry.id.trim().toLowerCase();
        if (!map.has(normalizedKey)) {
          map.set(normalizedKey, {
            key: entry.id,
            label: entry.text || entry.id,
            url
          });
        }
      }
    }
    return map;
  }
  var poe1SymbolByKeyStore = derived2(
    staticsPoe,
    ($staticsPoe) => buildSymbolMap(POE1_SYMBOLS, $staticsPoe)
  );
  var poe2SymbolByKeyStore = derived2(
    staticsPoe2,
    ($staticsPoe2) => buildSymbolMap(POE2_SYMBOLS, $staticsPoe2)
  );
  var POE1_FILTER_ID_TO_KEY = {
    //weapon
    weapon_filters: "whetstone",
    // armour
    armour_filters: "scrap",
    // socket
    socket_filters: "chrome",
    sockets: "jewellers",
    links: "fusing",
    // map
    map_filters: "map-tier-16",
    map_tier: "map-tier-16",
    map_blighted: "blighted-map-tier-16",
    map_uberblighted: "blight-ravaged-map-tier-16",
    map_completion_reward: "valdo-map",
    // heist
    heist_filters: "rogues-marker",
    heist_agility: "agility",
    heist_counter_thaumaturgy: "thaumaturgy",
    heist_engineering: "engineering",
    heist_demolition: "demolition",
    heist_lockpicking: "lockpicking",
    heist_perception: "perception",
    heist_trap_disarmament: "traps",
    heist_brute_force: "force",
    heist_deception: "deception",
    //sanctum
    sanctum_filters: "sanctum",
    //ultimatum
    ultimatum_filters: "ultimatum",
    // misc
    gem_level: "rgem",
    gem_transfigured: "transgem",
    gem_vaal: "vaalgem",
    identified: "wisdom",
    unidentified_tier: "wisdom",
    searing_item: "searing",
    tangled_item: "tangled",
    veiled: "veiled",
    fractured: "fractured",
    synthesised_item: "synthesis",
    replica: "replica",
    mutated: "breach",
    vestigial: "vestigial",
    crafted: "crafted",
    // vestigial: "beastiary",
    corrupted: "vaal",
    twice_corrupted: "vaal",
    gem_imbued: "imbued",
    mirrored: "mirror",
    memory_level: "memory-strand",
    intangibility: "intangibility",
    foreseeing: "hinekoras-lock"
  };
  var POE2_FILTER_ID_TO_KEY = {
    identified: "wisdom",
    unidentified_tier: "wisdom",
    veiled: "desecrated",
    fractured: "fracturing-orb",
    mutated: "vaal-cultivation-orb",
    crafted: "crafted",
    corrupted: "vaal",
    twice_corrupted: "vaal",
    mirrored: "mirror",
    map_tier: "waystone-15",
    foreseeing: "hinekoras-lock",
    sanctified: "omen-of-sanctification",
    gem_level: "uncut-skill-gem-20",
    gem_sockets: "perfect-jewellers-orb",
    sanctum_gold: "barya",
    rune_sockets: "artificers",
    total_augment_sockets: "artificers",
    ultimatum_hint: "inscribed_ultimatum2",
    cowardly: "cowardly-fate",
    victorious: "victorious-fate",
    deadly: "deadly-fate"
  };
  function getModSymbolByName(name, isPoe2 = true, prop109, hash2, lang = get2(currentLanguage)) {
    if (!name) return null;
    const normalized = name.trim().toLowerCase();
    const key2 = resolveModKeyByName(normalized, isPoe2, lang, prop109, hash2);
    if (!key2) return null;
    const byKey = get2(isPoe2 ? poe2SymbolByKeyStore : poe1SymbolByKeyStore);
    return byKey.get(key2) ?? null;
  }
  function getModSymbolByFilterID(filterId, isPoe2 = true) {
    if (!filterId) return null;
    const normalized = filterId.trim().toLowerCase();
    const stripped = normalized.replace(/_(item|mod|mods)$/, "");
    const map = isPoe2 ? POE2_FILTER_ID_TO_KEY : POE1_FILTER_ID_TO_KEY;
    const byKey = get2(isPoe2 ? poe2SymbolByKeyStore : poe1SymbolByKeyStore);
    const key2 = map[normalized] ?? map[stripped] ?? stripped;
    return byKey.get(key2) ?? null;
  }
  function getCategorySymbols(item, isPoe2) {
    return (isPoe2 ? POE2_SYMBOLS : POE1_SYMBOLS).filter((s) => s.test(item)).map(({ key: key2, label, url }) => ({ key: key2, label, url }));
  }
  poe1SymbolByKeyStore.subscribe(() => {
  });
  poe2SymbolByKeyStore.subscribe(() => {
  });

  // bridge.js
  var game = Lens.catalog.game;
  Lens.symbols = categorySymbols_exports;
  Lens.gameImages = {};
  Lens.assets.then((a) => Lens.gameImages = a.games || {});
  var stats = [statsPoe, statsPoe2];
  var art = [staticsPoe, staticsPoe2];
  var active;
  var revision = 0;
  Lens.cdn = /* @__PURE__ */ Object.create(null);
  Lens.names = /* @__PURE__ */ Object.create(null);
  Lens.imageURL = (raw) => {
    if (typeof raw !== "string" || !raw) return "";
    try {
      const u = new URL(raw, "https://web.poecdn.com/");
      if (u.origin === "https://web.poecdn.com" && !u.username && !u.password && /^\/(?:image\/Art\/|gen\/image\/)/.test(u.pathname))
        return u.href;
    } catch {
    }
    return "";
  };
  document.addEventListener("pot-catalog", (e) => {
    if (typeof e.detail !== "string") return;
    try {
      const { exchangeData, knownStats, leagues } = JSON.parse(e.detail);
      if (Array.isArray(leagues)) Lens.addLeagues(leagues);
      if (Array.isArray(knownStats)) stats[game].set(knownStats);
      if (Array.isArray(exchangeData)) {
        for (const g of exchangeData)
          for (const entry of g.entries || []) {
            const url = Lens.imageURL(entry.image);
            if (typeof entry.text === "string") Lens.names[entry.id] = entry.text;
            if (url && typeof entry.id === "string") Lens.cdn[entry.id] = url;
          }
        art[game].set(exchangeData);
        Lens.repaint?.();
      }
    } catch {
    }
  });
  Lens.ready = (async () => {
    await Lens.ratesReady;
    const data = await browser.storage.local.get(["settings", "custom", "disabledIds"]);
    const old = data.settings?.rules;
    if (old && !data.custom && !data.disabledIds) {
      let visit = function(nodes) {
        for (const node of nodes) node.elements ? visit(node.elements) : rules.push(node);
      };
      const rules = [];
      visit(defaultColorCoding_default);
      const same = (a, b) => a.on && a.name === b.name && a.color.toLowerCase() === b.color.toLowerCase() && JSON.stringify(a.words) === JSON.stringify(b.keywords);
      const disabledIds = rules.filter((r) => !old.some((o) => same(o, r))).map((r) => r.id);
      const custom = old.filter((o) => o.on && !rules.some((r) => same(o, r))).map((o) => ({ id: crypto.randomUUID(), name: o.name, color: o.color, keywords: o.words }));
      await browser.storage.local.set({ custom, disabledIds });
    }
    statColorCodingEnabled.set(data.settings?.stats !== false);
    await Promise.all([loadStatColorConfigsFromDisk(), loadStatGroupPresets()]);
    statKeywordColorsStore.subscribe((list) => {
      Lens.rules = list.map((r) => ({ on: true, color: r.color, words: r.keywords }));
      Lens.recolor?.();
    });
    statGroupPresetsStore.subscribe((list) => {
      Lens.catalog.groups = list.filter(
        (p) => p.game === "any" || p.game === (game ? "poe2" : "poe")
      );
      Lens.regroup?.();
    });
  })();
  browser.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    for (const [key2, store] of [
      ["custom", customNodesStore],
      ["disabledIds", disabledIdsStore],
      ["presets", statGroupPresetsStore]
    ]) {
      const next2 = changes[key2]?.newValue;
      if (Array.isArray(next2) && JSON.stringify(get2(store)) !== JSON.stringify(next2)) store.set(next2);
    }
    if (changes.settings?.newValue)
      statColorCodingEnabled.set(changes.settings.newValue.stats !== false);
  });
  Lens.editor = async (key2, target, onStatus) => {
    const turn = ++revision;
    if (active) {
      unmount(active);
      active = null;
    }
    if (!["groups", "colors", "prices"].includes(key2)) return;
    await Lens.ready;
    if (turn !== revision) return;
    if (key2 === "groups") {
      document.dispatchEvent(new Event("tl-read-rendered"));
      if (!get2(stats[1 - game]).length) {
        onStatus("Loading public stats for PoE " + (2 - game) + "\u2026");
        const res = await browser.runtime.sendMessage({ kind: "publicStats", game: 1 - game }).catch(() => null);
        if (res?.result?.length) stats[1 - game].set(res.result);
      }
      if (turn !== revision) return;
      const missing = stats.flatMap((s, i) => get2(s).length ? [] : ["PoE " + (i + 1)]);
      onStatus(
        missing.length ? "Stats unavailable for " + missing.join(" and ") + ". Reopen Stat Groups to retry." : "",
        !!missing.length
      );
    }
    Lens.rateStatus = onStatus;
    active = mount(key2 === "prices" ? ExchangeTab : key2 === "colors" ? ColorCodingTab : StatGroupsTab, {
      target,
      props: { onStatus }
    });
  };
  window.addEventListener("pagehide", () => {
    flushCustomSave();
    flushStatGroupPresets();
  });
})();
