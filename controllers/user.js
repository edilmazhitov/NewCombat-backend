  import UserModel from "../models/user.js";
  import bcrypt from "bcrypt";
  import jwt from "jsonwebtoken";


  class User {
    async registerUser(req, res) {
      try {
        const password = String(req.body.password || '');
        if (!password) {
          return res.status(400).json({ message: 'Пароль обязателен' });
        }

        const salt = await bcrypt.genSalt(5);
        const hash = await bcrypt.hash(password, salt);

        const doc = new UserModel({
          email: req.body.email,
          nickname: req.body.nickname,
          password: hash,   // <-- поле password
          balance: 0
        });

        const user = await doc.save();

        const token = this.generateToken(user._id);

        const { password: _, ...userData } = user._doc; // исключаем пароль из ответа

        res.status(201).json({
          ...userData,
          token
        });

      } catch (err) {
        console.log(err);
        res.status(500).json({ message: 'Ошибка при регистрации' });
      }
    }

    async loginUser(req, res) {
      try {
        const user = await UserModel.findOne({ email: req.body.email });

        if (!user) return res.status(404).json({ message: 'Пользователь не найден' });

        const isValidPass = await bcrypt.compare(req.body.password, user.password);

        if (!isValidPass) return res.status(400).json({ message: 'Неверный логин или пароль' });

        const token = this.generateToken(user._id);

        const { password: _, ...userData } = user._doc;

        res.json({ ...userData, token });

      } catch (err) {
        console.log(err);
        res.status(500).json({ message: 'Ошибка при авторизации' });
      }
    }

    generateToken(userId) {
      return jwt.sign({ _id: userId }, 'secret123', { expiresIn: '30d' });
    }


    async getAllUsers(req,res) {
      try {
        const allUsers = UserModel.find(

        )

        if (!allUsers) {
          res.status(500).json({message: "Пользователи на базе данных нету"})
        }

        res.status(200).json(allUsers)
      } catch (err) {
        res.status(500).json({message: "Пользователи не найдено"})
      }
    }


    async clicker(req, res) {
      try {
        const user = await UserModel.findById(req.userId);
        if (!user) {
          return res.status(404).json({ message: 'Пользователь не найден' });
        }

        const amount = Number(req.body.amount);

        if (!amount) {
          return res.status(400).json({
            status: "error",
            message: "Сумма не введена"
          });
        }

        user.balance += amount;
        await user.save();

        res.json({ balance: user.balance });
      } catch (err) {
        console.log(err);
        res.status(500).json({ message: 'Ошибка при клике' });
      }
    }

  }

  export default User