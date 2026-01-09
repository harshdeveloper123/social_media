
const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return res.status(400).json({
        message: "Validation error",
        errors: error.details.map((err) => err.message),
      });
    }

    req.body = value; 
    next();
  };
};

module.exports = validate;



// const validate = (schema, property = "body") => {
//   return (req, res, next) => {
//     const dataToValidate = req[property];

//     const { error, value } = schema.validate(dataToValidate, {
//       abortEarly: false,
//       stripUnknown: true,
//     });

//     if (error) {
//       return res.status(400).json({
//         success: false,
//         message: "Validation error",
//         errors: error.details.map((err) => err.message),
//       });
//     }

//     req[property] = value; // replace with sanitized data
//     next();
//   };
// };

// module.exports = validate;

