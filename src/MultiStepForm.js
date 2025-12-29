import React, { useReducer } from "react";

/* ---------------- INITIAL STATE ---------------- */
const initialState = {
  step: 1,
  formData: {
    name: "",
    email: "",
    username: "",
    password: "",
  },
  errors: {},
  isSubmitted: false,
};


/* ---------------- REDUCER FUNCTION ---------------- */
function reducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.field]: action.value,
        },
        errors: {
          ...state.errors,
          [action.field]: "",
        },
      };

    case "SET_ERRORS":
      return { ...state, errors: action.errors };

    case "NEXT_STEP":
      return { ...state, step: state.step + 1 };

    case "PREVIOUS_STEP":
      return { ...state, step: state.step - 1 };

    case "SUBMIT_FORM":
      return { ...state, isSubmitted: true };

    case "RESET_FORM":
      return initialState;

    default:
      return state;
  }
}


/* ---------------- COMPONENT ---------------- */
export default function MultiStepForm() {
  const [state, dispatch] = useReducer(reducer, initialState);

  /* ---------------- HANDLER ---------------- */
  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  /* ---------------- UI ---------------- */
  if (state.isSubmitted) {
    return (
      <div>
        <h2>🎉 Form Submitted Successfully!</h2>
        <button onClick={() => dispatch({ type: "RESET_FORM" })}>
          Fill Again
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Step {state.step} of 3</h2>

      {/* STEP 1 */}
      {state.step === 1 && (
        <>
          <input
            name="name"
            placeholder="Name"
            value={state.formData.name}
            onChange={handleChange}
          />
          <br /><br />
          <input
            name="email"
            placeholder="Email"
            value={state.formData.email}
            onChange={handleChange}
          />
          <br /><br />
          <button onClick={() => dispatch({ type: "NEXT_STEP" })}>
            Next
          </button>
        </>
      )}

      {/* STEP 2 */}
      {state.step === 2 && (
        <>
          <input
            name="username"
            placeholder="Username"
            value={state.formData.username}
            onChange={handleChange}
          />
          <br /><br />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={state.formData.password}
            onChange={handleChange}
          />
          <br /><br />
          <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
            Back
          </button>
          <button onClick={() => dispatch({ type: "NEXT_STEP" })}>
            Next
          </button>
        </>
      )}

      {/* STEP 3 */}
      {state.step === 3 && (
        <>
          <h3>Review Details</h3>
          <p>Name: {state.formData.name}</p>
          <p>Email: {state.formData.email}</p>
          <p>Username: {state.formData.username}</p>

          <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
            Back
          </button>
          <button onClick={() => dispatch({ type: "SUBMIT_FORM" })}>
            Submit
          </button>
        </>
      )}
    </div>
  );
}
