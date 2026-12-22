const UserDTO = (user) => {
    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        subscriptionType: user.subscriptionType,
        subscriptionDate: user.subscriptionDate,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
    };
};

module.exports = UserDTO;