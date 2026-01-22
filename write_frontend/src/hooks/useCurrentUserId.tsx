
const useCurrentUserId = () => {
    return localStorage.getItem('auth-user')
}

export default useCurrentUserId;
