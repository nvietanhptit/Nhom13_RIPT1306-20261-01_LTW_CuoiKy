const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateLoginForm = ({ email, password }) => {
  const errors = {};

  if (!email.trim()) {
    errors.email = "Vui lòng nhập email";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Email không đúng định dạng";
  }

  if (!password) {
    errors.password = "Vui lòng nhập mật khẩu";
  }

  return errors;
};

const NAME_MIN_LENGTH = 2;
const PASSWORD_MIN_LENGTH = 6;

export const validateRegisterForm = ({
  name,
  email,
  password,
  confirmPassword,
}) => {
  const errors = {};

  if (!name.trim()) {
    errors.name = "Vui lòng nhập họ tên";
  } else if (name.trim().length < NAME_MIN_LENGTH) {
    errors.name = `Họ tên tối thiểu ${NAME_MIN_LENGTH} ký tự`;
  }

  if (!email.trim()) {
    errors.email = "Vui lòng nhập email";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Email không đúng định dạng";
  }

  if (!password) {
    errors.password = "Vui lòng nhập mật khẩu";
  } else if (password.length < PASSWORD_MIN_LENGTH) {
    errors.password = `Mật khẩu tối thiểu ${PASSWORD_MIN_LENGTH} ký tự`;
  }

  if (!confirmPassword) {
    errors.confirmPassword = "Vui lòng nhập lại mật khẩu";
  } else if (confirmPassword !== password) {
    errors.confirmPassword = "Mật khẩu nhập lại không khớp";
  }

  return errors;
};

export const validateRecipeForm = ({
  name,
  category,
  cookTime,
  difficulty,
  ingredients,
  steps,
}) => {
  const errors = {};

  if (!name.trim()) {
    errors.name = "Vui lòng nhập tên món ăn";
  } else if (name.trim().length < 3) {
    errors.name = "Tên món ăn phải có ít nhất 3 ký tự";
  }

  if (!category) {
    errors.category = "Vui lòng chọn loại món";
  }

  if (!cookTime || Number(cookTime) <= 0) {
    errors.cookTime = "Thời gian nấu phải lớn hơn 0";
  }

  if (!difficulty) {
    errors.difficulty = "Vui lòng chọn độ khó";
  }

  const hasEmptyIngredient = ingredients.some(
    (item) => !item.name.trim() || !item.quantity.trim(),
  );
  if (hasEmptyIngredient) {
    errors.ingredients = "Vui lòng điền đủ tên và số lượng cho mỗi nguyên liệu";
  }

  const hasEmptyStep = steps.some((item) => !item.content.trim());
  if (hasEmptyStep) {
    errors.steps = "Vui lòng điền đủ nội dung cho mỗi bước nấu";
  }

  return errors;
};
